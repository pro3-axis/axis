import { addDays, currentTime, demoDay, fromKey, todayKey } from './domain';
import type { CalendarId, Event, Priority, TimeReference } from './domain';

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

/** Checkable leaves, including through intermediate groups. */
function taskLeaves(tasks: TaskNode[], id: string) {
  const below = new Set([id, ...descendantIds(tasks, id)]);
  return tasks.filter(task => below.has(task.id) && task.kind === 'task'
    && !descendantIds(tasks, task.id).some(childId => tasks.some(child => child.id === childId && child.kind === 'task')));
}
export function progress(tasks: TaskNode[], id: string) {
  const leaves = taskLeaves(tasks, id);
  return { done: leaves.filter(task => task.done).length, total: leaves.length };
}
export function reconcileTasks(tasks: TaskNode[]): TaskNode[] {
  return tasks.map(task => {
    if (task.kind !== 'task') return task;
    const leaves = taskLeaves(tasks, task.id);
    return leaves.some(leaf => leaf.id !== task.id)
      ? { ...task, done: leaves.every(leaf => Boolean(leaf.done)) } : task;
  });
}
export function setDone(tasks: TaskNode[], id: string, done: boolean): TaskNode[] {
  const affected = new Set([id, ...descendantIds(tasks, id)]);
  return reconcileTasks(tasks.map(task => affected.has(task.id) && task.kind === 'task' ? { ...task, done } : task));
}
export function removeTask(tasks: TaskNode[], id: string) {
  const gone = new Set([id, ...descendantIds(tasks, id)]);
  return reconcileTasks(tasks.filter(task => !gone.has(task.id)));
}

/** Moving a node also moves its whole subtree to the parent's calendar. */
export function updateTask(tasks: TaskNode[], id: string, changes: Partial<TaskNode>) {
  const subtree = new Set([id, ...descendantIds(tasks, id)]);
  return reconcileTasks(tasks.map(task => task.id === id ? { ...task, ...changes }
    : changes.calendar && subtree.has(task.id) ? { ...task, calendar: changes.calendar } : task));
}

/** Nodes that may contain `id`: anything except itself and its own descendants. */
export function possibleParents(tasks: TaskNode[], id?: string) {
  const excluded = new Set(id ? [id, ...descendantIds(tasks, id)] : []);
  return tasks.filter(task => !excluded.has(task.id));
}

export const daysUntil = (due: string, today = todayKey()) =>
  Math.round((fromKey(due).getTime() - fromKey(today).getTime()) / 86_400_000);

export function dueLabel(due: string, today = todayKey()) {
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
  && !ancestors(tasks, task.id).some(parent => parent.kind === 'task'));

export const durationLabel = (mins: number) => mins >= 60 ? `${+(mins / 60).toFixed(1)} h`.replace('.', ',') : `${mins} min`;

/** Future work sessions; historical bookings are not proof that work was completed. */
export const bookedSessions = (events: Event[], taskId: string, now = currentTime()) =>
  events.filter(event => event.taskId === taskId && (event.date > now.date || (event.date === now.date && event.end > now.minute)))
    .sort((a, b) => a.date.localeCompare(b.date) || a.start - b.start);
export function remainingMinutes(tasks: TaskNode[], task: TaskNode) {
  if (task.done) return 0;
  const leaves = taskLeaves(tasks, task.id);
  if (leaves.length && leaves.every(leaf => leaf.estimate !== undefined)) {
    return leaves.reduce((sum, leaf) => sum + (leaf.done ? 0 : leaf.estimate!), 0);
  }
  const estimate = task.estimate ?? 60;
  const { done, total } = progress(tasks, task.id);
  return Math.max(0, Math.ceil(estimate * (total ? 1 - done / total : 1)));
}
/** A task that is already overdue can still be planned today. */
export function planningDeadline(task: TaskNode, today = todayKey()) {
  return task.due && (task.due < today ? today : task.due);
}
export function taskPlanning(tasks: TaskNode[], events: Event[], task: TaskNode, now = currentTime()) {
  const remaining = remainingMinutes(tasks, task);
  const deadline = planningDeadline(task, now.date);
  const intervals = bookedSessions(events, task.id, now).filter(event => !deadline || event.date <= deadline);
  let reserved = 0, date = '', end = 0;
  for (const event of intervals) {
    if (event.date !== date) { date = event.date; end = 0; }
    const start = Math.max(event.start, end, event.date === now.date ? now.minute : 0);
    reserved += Math.max(0, event.end - start);
    end = Math.max(end, event.end);
  }
  return { remaining, reserved, unreserved: Math.max(0, remaining - reserved) };
}
export function urgency(tasks: TaskNode[], task: TaskNode, today = todayKey(), events: Event[] = [], now: TimeReference = { date: today, minute: 0 }) {
  if (!task.due) return 0;
  const days = daysUntil(task.due, today);
  const hoursPerDay = taskPlanning(tasks, events, task, now).unreserved / 60 / Math.max(days + 1, 1);
  return (days < 0 ? 100 : 0) + hoursPerDay * 10 + (task.priority ?? 2);
}

export type Recommendation = { task: TaskNode; date: string; start: number; end: number; remaining: number; reason: string };
type Busy = Pick<Event, 'date' | 'start' | 'end'>;
const studyStart = 9 * 60;
const studyEnd = 21 * 60;
const maxSession = 120;

function freeSlot(busy: Busy[], now: TimeReference, to: string, length: number) {
  for (let date = now.date; date <= to; date = addDays(date, 1)) {
    const first = Math.ceil(Math.max(studyStart, date === now.date ? now.minute : studyStart) / 15) * 15;
    for (let start = first; start + length <= studyEnd; start += 15) {
      const end = start + length;
      if (!busy.some(item => item.date === date && item.start < end && start < item.end)) return { date, start, end };
    }
  }
}
export function recommendSessions(tasks: TaskNode[], events: Event[], now = currentTime(), limit = 3): Recommendation[] {
  const busy: Busy[] = [...events];
  const result: Recommendation[] = [];
  const candidates = openTasks(tasks)
    .filter(task => task.due && taskPlanning(tasks, events, task, now).unreserved > 0)
    .sort((a, b) => urgency(tasks, b, now.date, events, now) - urgency(tasks, a, now.date, events, now));
  for (const task of candidates) {
    if (result.length >= limit) break;
    const { remaining, unreserved } = taskPlanning(tasks, events, task, now);
    const length = Math.min(unreserved, maxSession);
    const last = planningDeadline(task, now.date)!;
    let slot = freeSlot(busy, now, last, length);
    for (let smaller = Math.floor((length - 1) / 15) * 15; !slot && smaller >= 15; smaller -= 15) {
      slot = freeSlot(busy, now, last, smaller);
    }
    if (!slot) continue;
    busy.push(slot);
    const when = dueLabel(task.due!, now.date);
    const reason = `${when}. Quedan ${durationLabel(remaining)} de trabajo, ${durationLabel(unreserved)} sin reservar.`;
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
