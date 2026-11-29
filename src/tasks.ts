import { addDays, dateLabel, demoDay, fromKey } from './domain';
import type { CalendarId, Event, Priority } from './domain';

// Any node can contain other nodes ("toggles inside toggles"):
// a group is a subject, topic or folder; a task can be checked off and may have subtasks.
export type TaskKind = 'group' | 'task';
export type TaskNode = {
  id: string;
  title: string;
  kind: TaskKind;
  calendar: CalendarId;
  parentId?: string;
  done?: boolean;
  due?: string;
  estimate?: number; // minutes
  priority?: Priority;
  collapsed?: boolean;
  mailId?: string;
};

export const childrenOf = (tasks: TaskNode[], parentId?: string) =>
  tasks.filter(task => task.parentId === parentId);

export function descendantIds(tasks: TaskNode[], id: string): string[] {
  return childrenOf(tasks, id).flatMap(child => [child.id, ...descendantIds(tasks, child.id)]);
}

export function ancestors(tasks: TaskNode[], id: string): TaskNode[] {
  const parent = tasks.find(task => task.id === tasks.find(item => item.id === id)?.parentId);
  return parent ? [...ancestors(tasks, parent.id), parent] : [];
}

export const taskPath = (tasks: TaskNode[], id: string) =>
  [...ancestors(tasks, id), tasks.find(task => task.id === id)].filter(Boolean).map(task => task!.title).join(' › ');

/** Done / total over the checkable leaves below a node (or the node itself if it is a leaf task). */
export function progress(tasks: TaskNode[], id: string) {
  const below = descendantIds(tasks, id);
  const leaves = tasks.filter(task => task.kind === 'task' && (below.length ? below.includes(task.id) : task.id === id)
    && !childrenOf(tasks, task.id).some(child => child.kind === 'task'));
  return { done: leaves.filter(task => task.done).length, total: leaves.length };
}

/** Checking a task checks its subtasks; a parent task is done exactly when all its subtasks are. */
export function setDone(tasks: TaskNode[], id: string, done: boolean): TaskNode[] {
  const affected = new Set([id, ...descendantIds(tasks, id)]);
  let next = tasks.map(task => affected.has(task.id) && task.kind === 'task' ? { ...task, done } : task);
  for (const parent of ancestors(next, id).reverse()) {
    if (parent.kind !== 'task') continue;
    const subtasks = childrenOf(next, parent.id).filter(child => child.kind === 'task');
    const allDone = subtasks.length > 0 && subtasks.every(child => child.done);
    next = next.map(task => task.id === parent.id ? { ...task, done: allDone } : task);
  }
  return next;
}

export function removeTask(tasks: TaskNode[], id: string) {
  const gone = new Set([id, ...descendantIds(tasks, id)]);
  return tasks.filter(task => !gone.has(task.id));
}

/** Moving a node also moves its whole subtree to the parent's calendar. */
export function updateTask(tasks: TaskNode[], id: string, changes: Partial<TaskNode>) {
  const subtree = new Set([id, ...descendantIds(tasks, id)]);
  return tasks.map(task => task.id === id ? { ...task, ...changes }
    : changes.calendar && subtree.has(task.id) ? { ...task, calendar: changes.calendar } : task);
}

/** Nodes that may contain `id`: anything except itself and its own descendants. */
export function possibleParents(tasks: TaskNode[], id?: string) {
  const excluded = new Set(id ? [id, ...descendantIds(tasks, id)] : []);
  return tasks.filter(task => !excluded.has(task.id));
}

export const daysUntil = (due: string, today = demoDay) =>
  Math.round((fromKey(due).getTime() - fromKey(today).getTime()) / 86_400_000);

export function dueLabel(due: string, today = demoDay) {
  const days = daysUntil(due, today);
  if (days < 0) return days === -1 ? 'Venció ayer' : `Venció hace ${-days} días`;
  if (days === 0) return 'Vence hoy';
  if (days === 1) return 'Vence mañana';
  return `Vence en ${days} días`;
}

export function sortTasks(a: TaskNode, b: TaskNode) {
  return Number(a.kind === 'task') - Number(b.kind === 'task')
    || Number(Boolean(a.done)) - Number(Boolean(b.done))
    || (a.due ?? '9999').localeCompare(b.due ?? '9999')
    || (b.priority ?? 0) - (a.priority ?? 0)
    || a.title.localeCompare(b.title, 'es');
}

/** Real tasks (not subtasks) that are still open. */
export const openTasks = (tasks: TaskNode[]) => tasks.filter(task => task.kind === 'task' && !task.done
  && tasks.find(parent => parent.id === task.parentId)?.kind !== 'task');

export const durationLabel = (mins: number) => mins >= 60 ? `${+(mins / 60).toFixed(1)} h`.replace('.', ',') : `${mins} min`;

/** Work sessions already booked in the agenda for a task, from today on. */
export const bookedSessions = (events: Event[], taskId: string, today = demoDay) =>
  events.filter(event => event.taskId === taskId && event.date >= today).sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start);

/** Estimated minutes left, discounting finished subtasks. */
export function remainingMinutes(tasks: TaskNode[], task: TaskNode) {
  const estimate = task.estimate ?? 60;
  const { done, total } = progress(tasks, task.id);
  const left = childrenOf(tasks, task.id).length && total ? estimate * (1 - done / total) : estimate;
  return Math.max(15, Math.ceil(left / 15) * 15);
}

/** Higher means "do it sooner": overdue first, then hours of work per day left, then priority. */
export function urgency(tasks: TaskNode[], task: TaskNode, today = demoDay) {
  if (!task.due) return 0;
  const days = daysUntil(task.due, today);
  const hoursPerDay = remainingMinutes(tasks, task) / 60 / Math.max(days + 1, 1);
  return (days < 0 ? 100 : 0) + hoursPerDay * 10 + (task.priority ?? 2);
}

export type Recommendation = { task: TaskNode; date: string; start: number; end: number; remaining: number; reason: string };
type Busy = Pick<Event, 'date' | 'start' | 'end'>;
const studyStart = 9 * 60;
const studyEnd = 21 * 60;
const maxSession = 120;

function freeSlot(busy: Busy[], from: string, to: string, length: number) {
  for (let date = from; date <= to; date = addDays(date, 1)) {
    for (let start = studyStart; start + length <= studyEnd; start += 15) {
      const end = start + length;
      if (!busy.some(item => item.date === date && item.start < end && start < item.end)) return { date, start, end };
    }
  }
}

/**
 * Proposes one work session for each of the most urgent open tasks that have a deadline and no session booked yet.
 * A session is at most 2 h, falls between 09:00 and 21:00 before the deadline, and never overlaps the agenda
 * or another proposed session.
 */
export function recommendSessions(tasks: TaskNode[], events: Event[], today = demoDay, limit = 3): Recommendation[] {
  const busy: Busy[] = [...events];
  const result: Recommendation[] = [];
  const candidates = openTasks(tasks)
    .filter(task => task.due && !bookedSessions(events, task.id, today).length)
    .sort((a, b) => urgency(tasks, b, today) - urgency(tasks, a, today));
  for (const task of candidates) {
    if (result.length >= limit) break;
    const remaining = remainingMinutes(tasks, task);
    const length = Math.min(remaining, maxSession);
    const last = task.due! < today ? today : task.due!;
    const slot = freeSlot(busy, today, last, length);
    if (!slot) continue;
    busy.push(slot);
    const days = daysUntil(task.due!, today);
    const when = days < 0 ? dueLabel(task.due!, today) : `${dueLabel(task.due!, today)} (${dateLabel(task.due!, { weekday: 'long', day: 'numeric' })})`;
    const reason = `${when}. Te quedan unas ${durationLabel(remaining)}${length < remaining ? `; empieza con una sesión de ${durationLabel(length)}` : ''}.`;
    result.push({ task, ...slot, remaining, reason });
  }
  return result;
}

type Seed = [id: string, title: string, kind: TaskKind, calendar: CalendarId, parent?: string, extra?: Partial<TaskNode>];
const seed: Seed[] = [
  ['bd', 'Bases de datos', 'group', 'uni'],
  ['bd-p3', 'Práctica 3: normalización', 'task', 'uni', 'bd', { due: addDays(demoDay, 2), estimate: 240, priority: 3, collapsed: true }],
  ['bd-p3-1', 'Leer el enunciado', 'task', 'uni', 'bd-p3', { done: true }],
  ['bd-p3-2', 'Diseñar el esquema E/R', 'task', 'uni', 'bd-p3'],
  ['bd-p3-3', 'Normalizar hasta 3FN', 'task', 'uni', 'bd-p3'],
  ['bd-p3-4', 'Subir la entrega al campus', 'task', 'uni', 'bd-p3'],
  ['redes', 'Redes', 'group', 'uni'],
  ['redes-lab', 'Informe del laboratorio 4', 'task', 'uni', 'redes', { due: addDays(demoDay, 5), estimate: 120, collapsed: true }],
  ['redes-lab-1', 'Ordenar las capturas de Wireshark', 'task', 'uni', 'redes-lab'],
  ['redes-lab-2', 'Redactar conclusiones', 'task', 'uni', 'redes-lab'],
  ['redes-exam', 'Repasar el tema 5 para el parcial', 'task', 'uni', 'redes', { due: addDays(demoDay, 8), estimate: 180 }],
  ['is', 'Ingeniería del software', 'group', 'uni'],
  ['is-axis', 'Proyecto Axis', 'group', 'uni', 'is'],
  ['is-axis-demo', 'Preparar la demo del sprint 3', 'task', 'uni', 'is-axis', { due: addDays(demoDay, 1), estimate: 90, priority: 3 }],
  ['is-axis-retro', 'Rellenar la retrospectiva', 'task', 'uni', 'is-axis', { due: addDays(demoDay, 3), estimate: 30, done: true }],
  ['work-api', 'Documentar la API de pagos', 'task', 'work', undefined, { due: addDays(demoDay, 3), estimate: 150, priority: 2, collapsed: true }],
  ['work-api-1', 'Endpoints de cobro', 'task', 'work', 'work-api', { done: true }],
  ['work-api-2', 'Ejemplos de errores', 'task', 'work', 'work-api'],
  ['work-hours', 'Enviar el parte de horas', 'task', 'work', undefined, { due: addDays(demoDay, -1), estimate: 15 }],
  ['personal-pass', 'Renovar el abono de transporte', 'task', 'personal', undefined, { due: addDays(demoDay, 6), estimate: 20 }],
  ['personal-gift', 'Comprar el regalo de Ana', 'task', 'personal', undefined, { due: addDays(demoDay, 9), estimate: 60 }],
];
export const seedTasks: TaskNode[] = seed.map(([id, title, kind, calendar, parentId, extra]) =>
  ({ id: 'task-' + id, title, kind, calendar, parentId: parentId && 'task-' + parentId, ...extra }));
