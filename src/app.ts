import './style.css';
import { ArrowUp, Bell, BookOpen, BriefcaseBusiness, CalendarDays, Check, ChevronLeft, ChevronRight, CircleCheck, Folder, GraduationCap, Heart, Inbox, ListChecks, Lock, PanelRightClose, Pencil, Plus, SlidersHorizontal, Sparkles, TriangleAlert, X } from 'lucide-static';
import { addDays, calendars, clock, conflicts, currentTime, dateLabel, dayEnd, dayStart, defaultPriorities, demoDay, eventPriority, isPastStart, todayKey, findEventsToMove, mail, nextSlot, overlapPairs, overlaps, parseAxel, parseAxelMove, priorityLabels, resolveOverlap, seedEvents, weekStart } from './domain';
import type { CalendarId, Draft, Event, Priority } from './domain';
import { childrenOf, daysUntil, descendantIds, dueLabel, durationLabel, openTasks, possibleParents, progress, recommendSessions, reconcileTasks, removeTask, seedTasks, setDone, sortTasks, taskPath, updateTask, taskPlanning, planningDeadline, ancestors, bookedSessions } from './tasks';
import { computeAlerts } from './alerts';
import type { TaskKind, TaskNode } from './tasks';

const root = document.querySelector<HTMLDivElement>('#app')!;
const dialog = document.querySelector<HTMLDialogElement>('#dialog')!;
const toast = document.querySelector<HTMLDivElement>('#toast')!;
const storageKey = 'axis-sprint3-v1';
type Stored = { events: Event[]; priorities: typeof defaultPriorities; resolvedChanges?: string[]; tasks?: TaskNode[]; dismissedAlerts?: string[] };
type Proposal = Draft & { targetId?: string; overlapWith?: string };
function restore(): Stored {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) return JSON.parse(stored) as Stored;
  } catch { /* Start with the demo when storage is unavailable. */ }
  return { events: seedEvents, priorities: { ...defaultPriorities } };
}
let { events, priorities, resolvedChanges = [], tasks = seedTasks, dismissedAlerts = [] } = restore();
tasks = reconcileTasks(tasks);
let selected = todayKey();
let view: 'week' | 'day' = 'week';
let page: 'agenda' | 'inbox' | 'tasks' = 'agenda';
let showDone = false;
let alertsOpen = false;
let accentPanel = !matchMedia('(max-width: 900px)').matches;
let pending: Proposal | undefined;
let moveSelection: { request: NonNullable<ReturnType<typeof parseAxelMove>>; events: Event[] } | undefined;
let messages: { type: 'user' | 'assistant'; text: string }[] = [];
const visible = new Set<CalendarId>(calendars.map(calendar => calendar.id));
let toastTimer: number | undefined;

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify({ events, priorities, resolvedChanges, tasks, dismissedAlerts, demoAnchor: demoDay })); }
  catch { notify('Los cambios estarán disponibles durante esta sesión.'); }
}
const escape = (value: string) => value.replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!);
const icons = {
  'arrow-up': ArrowUp, bell: Bell, 'book-open': BookOpen, 'briefcase-business': BriefcaseBusiness,
  'calendar-days': CalendarDays, check: Check, 'chevron-left': ChevronLeft, 'chevron-right': ChevronRight,
  'circle-check': CircleCheck, folder: Folder, 'graduation-cap': GraduationCap, heart: Heart, inbox: Inbox,
  'list-checks': ListChecks, lock: Lock, 'panel-right-close': PanelRightClose, pencil: Pencil, plus: Plus, 'sliders-horizontal': SlidersHorizontal,
  sparkles: Sparkles, 'triangle-alert': TriangleAlert, x: X,
};
const icon = (name: keyof typeof icons, size = 18) =>
  `<span class="icon" style="--icon-size:${size}px" aria-hidden="true">${icons[name]}</span>`;
const robot = (size = '') => `<span class="robot ${size}" aria-hidden="true"><i></i><b></b><em></em></span>`;
const cap = (text: string) => text[0].toUpperCase() + text.slice(1);
const eventTime = (draft: Draft) => `${clock(draft.start)} – ${clock(draft.end)}`;
const eventSchedule = (draft: Draft) =>
  `${cap(dateLabel(draft.date, { weekday: 'long', day: 'numeric', month: 'short' }))} · ${eventTime(draft)}`;
const mailApplied = (item: typeof mail[number]) =>
  item.targetId ? resolvedChanges.includes(item.id) : events.some(event => event.mailId === item.id) || tasks.some(task => task.mailId === item.id);
const mailNeedsAction = (item: typeof mail[number]) =>
  !mailApplied(item) && (!item.targetId || events.some(event => event.id === item.targetId));
const calendarOf = (id: CalendarId) => calendars.find(calendar => calendar.id === id)!;
const btn = (action: string, label: string, symbol: keyof typeof icons) => `<button class="icon-btn" type="button" data-action="${action}" title="${label}" aria-label="${label}">${icon(symbol)}</button>`;
const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;
const examples = ['¿Qué hago ahora?', 'Tutoría el siguiente jueves a las 17:00', 'Reunión el miércoles a las 16:30', 'Estudiar mates el 3 de diciembre de 9 a 11', 'Mueve la reunión de prácticas al viernes a las 12:30'];
const hours = Array.from({ length: (dayEnd - dayStart) / 60 }, (_, i) => dayStart + i * 60);

function notify(text: string) {
  toast.textContent = text;
  toast.classList.add('show');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3600);
}
function sidebar() {
  const sorted = [...calendars].sort((a, b) => priorities[b.id] - priorities[a.id]);
  return `<aside class="sidebar">
    <nav class="main-nav" aria-label="Aplicación">
      <button data-action="agenda" class="${page === 'agenda' ? 'active' : ''}" ${page === 'agenda' ? 'aria-current="page"' : ''}>${icon('calendar-days')} Agenda</button>
      <button data-action="inbox" class="${page === 'inbox' ? 'active' : ''}" ${page === 'inbox' ? 'aria-current="page"' : ''}>${icon('inbox')} Correo <span class="nav-count">${mail.filter(mailNeedsAction).length}</span></button>
      <button data-action="tasks" class="${page === 'tasks' ? 'active' : ''}" ${page === 'tasks' ? 'aria-current="page"' : ''}>${icon('list-checks')} Tareas <span class="nav-count">${pendingTasks().length}</span></button>
    </nav>
    <div class="side-rule"></div>
    <div class="side-caption"><h2>Mis calendarios</h2>${btn('priorities', 'Editar prioridades', 'sliders-horizontal')}</div>
    <div class="calendars">${sorted.map(calendar => `<label class="calendar-filter ${calendar.id}">
      <input type="checkbox" data-calendar="${calendar.id}" ${visible.has(calendar.id) ? 'checked' : ''}>
      <span class="cal-dot">${icon('check', 12)}</span><span>${calendar.name}</span>
    </label>`).join('')}</div>
    <div class="sidebar-bottom"><div class="avatar">R</div><div><strong>Rafa</strong><small>Espacio de demostración</small></div></div>
  </aside>`;
}
function rangeLabel() {
  if (view === 'day') return cap(dateLabel(selected, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
  const start = weekStart(selected);
  const end = addDays(start, 6);
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' };
  const sameMonth = start.slice(0, 7) === end.slice(0, 7);
  return `${sameMonth ? Number(start.slice(-2)) : dateLabel(start, options)} – ${dateLabel(end, { ...options, year: 'numeric' })}`;
}
function placedEvents(day: string, dayEvents: Event[]) {
  const sorted = dayEvents.filter(event => event.date === day).sort((a, b) => a.start - b.start || eventPriority(b, priorities) - eventPriority(a, priorities) || b.end - a.end);
  const lanes: Event[] = [];
  let group: { event: Event; lane: number }[] = [];
  const layout: { event: Event; lane: number; count: number }[] = [];
  function flush() {
    layout.push(...group.map(item => ({ ...item, count: lanes.length })));
    lanes.length = 0;
    group = [];
  }
  for (const event of sorted) {
    if (lanes.every(existing => existing.end <= event.start)) flush();
    let lane = lanes.findIndex(existing => existing.end <= event.start);
    if (lane === -1) lane = lanes.length;
    lanes[lane] = event;
    group.push({ event, lane });
  }
  flush();
  return layout.map(({ event, lane, count }) => {
    const top = (event.start - dayStart) / 60;
    const height = (event.end - event.start) / 60;
    const conflict = events.some(other => other.id !== event.id && overlaps(other, event));
    return `<button class="event ${event.calendar}${conflict ? ' has-conflict' : ''}${height < 1 ? ' short' : ''}" data-event="${event.id}"
      style="--top:${top};--length:${height};--lane:${lane};--lanes:${count}" title="${escape(event.title)} · ${eventTime(event)}"
      aria-label="${escape(event.title)} · ${eventTime(event)}${event.locked ? ' · Horario bloqueado' : ''}${conflict ? ' · Con conflicto' : ''}">
      <span class="event-time">${clock(event.start)}<span class="event-symbols">${event.locked ? icon('lock', 12) : ''}${conflict ? icon('triangle-alert', 12) : ''}</span></span><strong>${escape(event.title)}</strong>
    </button>`;
  }).join('');
}
function agenda() {
  const days = view === 'day' ? [selected] : Array.from({ length: 7 }, (_, i) => addDays(weekStart(selected), i));
  const rangeEvents = events.filter(event => days.includes(event.date));
  const conflictingEvents = rangeEvents.filter(event => rangeEvents.some(other => other.id !== event.id && overlaps(other, event)));
  const shown = rangeEvents.filter(event => visible.has(event.calendar));
  const zone = dateLabel(selected, { hour: 'numeric', timeZoneName: 'short' }).split(' ').at(-1);
  return `<main class="main">
    <div class="section-head"><div><h1>Mi agenda</h1><p>Universidad, prácticas y vida personal en un solo lugar.</p></div>
      <button class="primary new-event" data-action="new">${icon('plus', 18)} Nuevo evento</button></div>
    <section class="schedule ${view === 'day' ? 'single-day' : ''}" aria-label="Calendario">
      <div class="schedule-toolbar">
        <div class="date-navigation"><button data-action="today" class="outline" title="Ir a la fecha actual">Hoy</button>
          <div class="arrow-group">${btn('previous', 'Periodo anterior', 'chevron-left')}${btn('next', 'Periodo siguiente', 'chevron-right')}</div>
          <h2>${rangeLabel()}</h2></div>
        <div class="switch" aria-label="Vista de calendario"><button data-action="week" aria-pressed="${view === 'week'}">Semana</button><button data-action="day" aria-pressed="${view === 'day'}">Día</button></div>
      </div>
      <div class="schedule-scroll" tabindex="0" aria-label="Cuadrícula de horarios">
        <div class="schedule-inner" style="--days:${days.length}">
          <div class="day-heads"><div class="timezone" title="Hora local">${zone}</div>
            ${days.map(day => `<button class="day-head ${day === selected ? 'selected' : ''}" data-date="${day}" aria-pressed="${day === selected}"><span>${dateLabel(day, { weekday: 'short' }).replace('.', '')}</span><strong>${Number(day.slice(-2))}</strong></button>`).join('')}
          </div>
          <div class="grid-body">
            <div class="hour-axis">${hours.map(hour => `<div>${clock(hour)}</div>`).join('')}</div>
            ${days.map(day => `<div class="day-column ${day === selected ? 'selected' : ''} ${[0, 6].includes(new Date(day + 'T12:00:00').getDay()) ? 'weekend' : ''}">
              ${hours.map(hour => `<button tabindex="-1" class="hour-slot" data-slot="${day},${hour}" aria-label="Nuevo evento a las ${clock(hour)}"></button>`).join('')}
              ${placedEvents(day, shown)}
            </div>`).join('')}
          </div>
        </div>
      </div>
      <div class="schedule-footer"><span>${plural(shown.length, 'evento visible', 'eventos visibles')}</span><span class="conflict-status ${conflictingEvents.length ? 'warning' : ''}">${icon(conflictingEvents.length ? 'triangle-alert' : 'circle-check', 16)} ${conflictingEvents.length ? plural(conflictingEvents.length, 'evento con conflicto', 'eventos con conflicto') : 'Sin conflictos en la agenda'}</span>${conflictingEvents.length ? '<button class="outline" data-action="resolve-overlap">Resolver solape</button>' : ''}</div>
    </section>
  </main>`;
}
function mailCard(item: typeof mail[number]) {
  const applied = mailApplied(item);
  const change = Boolean(item.targetId);
  const available = mailNeedsAction(item);
  const asTask = tasks.some(task => task.mailId === item.id);
  const status = change ? 'Cambio aplicado' : asTask ? 'En tareas' : 'En agenda';
  const suggestTask = item.suggest === 'task';
  const preview = suggestTask && item.due
    ? `Entrega ${dateLabel(item.due, { weekday: 'long', day: 'numeric', month: 'short' })}${item.estimate ? ` · unas ${durationLabel(item.estimate)}` : ''}`
    : eventSchedule({ ...item, source: 'mail' });
  // A change email can only move its event. Any other email can become an event or a task; Axel marks its suggestion.
  const buttons = change
    ? `<button class="primary" data-mail="${item.id}">Revisar cambio</button>`
    : `<button class="${suggestTask ? 'outline' : 'primary'}" data-mail="${item.id}">${icon('calendar-days', 15)} Crear evento</button>
       <button class="${suggestTask ? 'primary' : 'outline'}" data-mail-task="${item.id}">${icon('list-checks', 15)} Crear tarea</button>`;
  return `<article class="mail-card${change && available ? ' mail-change' : ''}">
    <div class="mail-icon ${item.calendar}">${icon(calendarOf(item.calendar).icon, 21)}</div>
    <div class="mail-content"><div class="mail-meta"><strong>${item.sender}</strong><span>${item.time}</span></div>
      <h3>${item.title}</h3><p>${item.text}</p>
      <div class="mail-actions">
        <span class="mail-date">${icon(applied ? 'circle-check' : 'calendar-days', 16)}
          ${applied ? status : available ? preview : 'Evento original no disponible'}
        </span>
        ${available ? `<span class="mail-buttons">${buttons}</span>` : ''}
      </div>
    </div>
  </article>`;
}
function inbox() {
  const ordered = [...mail].sort((a, b) =>
    Number(Boolean(b.targetId)) - Number(Boolean(a.targetId)) || priorities[b.calendar] - priorities[a.calendar]);
  const needingAction = ordered.filter(mailNeedsAction);
  const otherMail = ordered.filter(item => !mailNeedsAction(item));
  return `<main class="main inbox"><div class="section-head"><div><h1>Correo</h1><p>Convierte tus correos en eventos o tareas. Axel propone y tú decides.</p></div></div>
    <section class="inbox-section" aria-labelledby="mail-action-heading">
      <h2 id="mail-action-heading">Requieren acción <span class="nav-count">${needingAction.length}</span></h2>
      <div class="mail-list">${needingAction.map(mailCard).join('') || '<p class="mail-empty">Estás al día.</p>'}</div>
    </section>
    ${otherMail.length ? `<section class="inbox-section" aria-labelledby="mail-other-heading">
      <h2 id="mail-other-heading">Otros correos</h2><div class="mail-list">${otherMail.map(mailCard).join('')}</div>
    </section>` : ''}
  </main>`;
}
const pendingTasks = () => openTasks(tasks);
const deadlines = () => Object.fromEntries(tasks.filter(task => task.due).map(task => [task.id, planningDeadline(task)!]));
const latestFor = (draft: Draft, original?: Event) => {
  const task = tasks.find(item => item.id === (draft.taskId ?? original?.taskId));
  return task ? planningDeadline(task) : undefined;
};
const slotLabel = (slot: { date: string; start: number; end: number }) =>
  `${cap(dateLabel(slot.date, { weekday: 'long', day: 'numeric', month: 'short' }))} · ${clock(slot.start)} – ${clock(slot.end)}`;
const activeAlerts = () => computeAlerts(tasks, events, mail.filter(mailNeedsAction)
  .map(item => ({ id: item.id, sender: item.sender, title: item.title, change: Boolean(item.targetId) })))
  .filter(alert => !dismissedAlerts.includes(alert.id));
function alertsPanel() {
  const list = activeAlerts();
  return `<div class="alerts-panel" role="region" aria-label="Avisos">
    <div class="alerts-head"><strong>Avisos</strong>${list.length ? '<button class="text-btn" data-action="dismiss-alerts">Descartar todos</button>' : ''}</div>
    ${list.map(alert => `<div class="alert-item ${alert.level}"><span class="alert-dot" aria-hidden="true"></span>
      <p>${escape(alert.text)}</p>
      <div class="alert-actions"><button class="outline" data-alert-go="${escape(alert.id)}">${alert.action}</button>
        <button class="icon-btn" data-alert-dismiss="${escape(alert.id)}" title="Descartar" aria-label="Descartar aviso">${icon('x', 14)}</button></div>
    </div>`).join('') || '<p class="alerts-empty">No tienes avisos. Todo en orden.</p>'}
  </div>`;
}
function bell() {
  const important = activeAlerts().filter(alert => alert.level !== 'info').length;
  return `<div class="alerts-wrap"><button class="outline bell" data-action="alerts" aria-expanded="${alertsOpen}" aria-label="Avisos${important ? `, ${important} importantes` : ''}">${icon('bell', 17)}${important ? `<span class="bell-count">${important}</span>` : ''}</button>
    ${alertsOpen ? alertsPanel() : ''}</div>`;
}
function recommend(taskId?: string) {
  const recommendations = recommendSessions(tasks, events, currentTime(), taskId ? Infinity : 1);
  const rec = taskId ? recommendations.find(item => item.task.id === taskId) : recommendations[0];
  pending = undefined;
  if (!rec) {
    reply(taskId ? 'No queda tiempo por reservar para esta tarea o no encuentro un hueco disponible.' : 'No encuentro sesiones disponibles para tareas con trabajo sin reservar. Revisa las fechas límite y los huecos de tu agenda.');
    return;
  }
  messages.push({ type: 'assistant', text: `Te propongo trabajar en «${rec.task.title}» el ${slotLabel(rec).toLowerCase()}. ${rec.reason}` });
  showProposal({ title: rec.task.title, calendar: rec.task.calendar, date: rec.date, start: rec.start, end: rec.end, source: 'axel', taskId: rec.task.id });
}
function recommendations() {
  const list = recommendSessions(tasks, events);
  if (!list.length) return '';
  return `<section class="recommendations" aria-labelledby="rec-heading">
    <h2 id="rec-heading">${icon('sparkles', 17)} Axel te recomienda</h2>
    <div class="rec-list">${list.map(rec => `<article class="rec-card ${rec.task.calendar}">
      <div class="rec-text"><strong>${escape(rec.task.title)}</strong>
        <span class="rec-slot">${icon('calendar-days', 14)} ${slotLabel(rec)}</span>
        <p>${escape(rec.reason)}</p></div>
      <button class="outline" data-recommend="${rec.task.id}">Reservar</button>
    </article>`).join('')}</div>
  </section>`;
}
function taskMeta(task: TaskNode) {
  const parts: string[] = [];
  const { done, total } = progress(tasks, task.id);
  const hasChildren = childrenOf(tasks, task.id).length > 0;
  if (hasChildren && total) parts.push(`<span class="task-progress" title="${done} de ${total} completadas">${done}/${total}</span>`);
  if (task.kind === 'task' && task.due && !task.done) {
    const days = daysUntil(task.due);
    parts.push(`<span class="task-due ${days < 0 ? 'late' : days <= 2 ? 'soon' : ''}">${dueLabel(task.due)}</span>`);
  }
  if (task.kind === 'task' && !task.done) {
    if (task.priority === 3) parts.push('<span class="task-priority">Alta</span>');
    if (task.priority === 1) parts.push('<span>Baja</span>');
    if (!ancestors(tasks, task.id).some(parent => parent.kind === 'task')) {
      const plan = taskPlanning(tasks, events, task);
      parts.push(`<span class="task-planning" title="Trabajo pendiente · tiempo reservado hasta la entrega · tiempo sin reservar">${durationLabel(plan.remaining)} pendientes · ${durationLabel(plan.reserved)} reservadas · ${durationLabel(plan.unreserved)} sin reservar</span>`);
    }
  }
  return parts.join('');
}
function taskTree(parentId: string | undefined, calendar: CalendarId): string {
  const items = childrenOf(tasks, parentId).filter(task => task.calendar === calendar && (showDone || !task.done)).sort(sortTasks);
  if (!items.length) return '';
  return `<ul class="task-tree">${items.map(task => {
    const kids = childrenOf(tasks, task.id).filter(child => showDone || !child.done);
    const open = !task.collapsed;
    const label = escape(task.title);
    return `<li class="task-node ${task.kind}${task.done ? ' done' : ''}">
      <div class="task-row">
        ${kids.length ? `<button class="task-toggle${open ? ' open' : ''}" data-task-toggle="${task.id}" aria-label="${open ? 'Contraer' : 'Desplegar'} ${label}" aria-expanded="${open}">${icon('chevron-right', 15)}</button>` : '<span class="task-toggle-spacer"></span>'}
        ${task.kind === 'task'
          ? `<label class="task-check"><input type="checkbox" data-task-done="${task.id}" ${task.done ? 'checked' : ''} ${progress(tasks, task.id).done > 0 && !task.done ? 'data-partial="true"' : ''}><span class="sr-only">Completar ${label}</span><span class="task-box">${icon('check', 12)}</span></label>`
          : `<span class="task-folder">${icon('folder', 16)}</span>`}
        ${kids.length ? `<button class="task-title task-title-toggle" data-task-toggle="${task.id}" aria-expanded="${open}">${label}</button>` : `<span class="task-title">${label}</span>`}
        <span class="task-meta">${taskMeta(task)}</span>
        <span class="task-actions">
          <button class="icon-btn" data-task-add="${task.id}" title="Añadir dentro" aria-label="Añadir dentro de ${label}">${icon('plus', 15)}</button>
          <button class="icon-btn" data-task-edit="${task.id}" title="Editar" aria-label="Editar ${label}">${icon('pencil', 15)}</button>
        </span>
      </div>
      ${open ? taskTree(task.id, calendar) : ''}
    </li>`;
  }).join('')}</ul>`;
}
function tasksPage() {
  const shown = calendars.filter(calendar => visible.has(calendar.id));
  return `<main class="main tasks"><div class="section-head"><div><h1>Tareas</h1><p>Organiza entregas y pendientes por asignatura, con subtareas dentro de cada una.</p></div>
      <button class="primary new-event" data-action="new-task">${icon('plus', 18)} Nuevo</button></div>
    ${recommendations()}
    <label class="hide-done"><input type="checkbox" name="show-done" ${showDone ? 'checked' : ''}> Mostrar completadas</label>
    ${shown.map(calendar => {
      const tree = taskTree(undefined, calendar.id);
      const open = pendingTasks().filter(task => task.calendar === calendar.id).length;
      return `<section class="task-section ${calendar.id}" aria-labelledby="tasks-${calendar.id}">
        <h2 id="tasks-${calendar.id}"><span class="dot"></span>${calendar.name}<span class="nav-count">${plural(open, 'pendiente', 'pendientes')}</span></h2>
        ${tree || '<p class="mail-empty">No hay nada aquí todavía.</p>'}
      </section>`;
    }).join('') || '<p class="mail-empty">Activa algún calendario en la barra lateral para ver sus tareas.</p>'}
  </main>`;
}
function openTask(task: Partial<TaskNode> & { kind: TaskKind }, note = '') {
  const editing = Boolean(task.id);
  const parents = possibleParents(tasks, task.id).sort((a, b) =>
    a.calendar.localeCompare(b.calendar) || taskPath(tasks, a.id).localeCompare(taskPath(tasks, b.id), 'es'));
  const calendar = task.calendar ?? 'uni';
  const inside = descendantIds(tasks, task.id ?? '').length;
  const noun = task.kind === 'group' ? 'grupo' : 'tarea';
  // New items choose their type here; an existing item keeps it.
  const chooseKind = !editing && !task.mailId;
  const taskFields = !editing || task.kind === 'task';
  dialog.innerHTML = `${dialogHeader(editing ? `Editar ${noun}` : task.mailId ? 'Nueva tarea desde un correo' : task.parentId ? 'Añadir dentro' : 'Nuevo')}
    ${note ? `<p class="task-note">${icon('sparkles', 15)} ${escape(note)}</p>` : ''}
    <form id="task-form" ${editing ? `data-id="${task.id}"` : ''}>
      ${chooseKind ? `<div class="kind-switch" role="radiogroup" aria-label="Tipo">
        <label><input type="radio" name="kind" value="task" ${task.kind === 'task' ? 'checked' : ''}>${icon('list-checks', 16)} Tarea</label>
        <label><input type="radio" name="kind" value="group" ${task.kind === 'group' ? 'checked' : ''}>${icon('folder', 16)} Grupo</label>
      </div>
      <p class="group-only kind-hint">Un grupo es una asignatura, un tema o un proyecto. Puede contener tareas y otros grupos, y se pliega como un toggle.</p>`
      : `<input type="hidden" name="kind" value="${task.kind}">`}
      ${task.mailId && !editing ? `<input type="hidden" name="mail-id" value="${task.mailId}">` : ''}
      <label>Título<input name="title" required maxlength="80" value="${escape(task.title ?? '')}" placeholder="${chooseKind ? 'Ej.: Práctica 3 o Bases de datos' : task.kind === 'group' ? 'Bases de datos' : 'Entregar la práctica 3'}"></label>
      ${taskFields ? `<label class="task-only">Fecha límite<input type="date" name="due" value="${task.due ?? ''}"></label>` : ''}
      <label>Dentro de<select name="task-parent"><option value="">Nada (nivel superior)</option>
        ${parents.map(parent => `<option value="${parent.id}" ${parent.id === task.parentId ? 'selected' : ''}>${calendarOf(parent.calendar).name} › ${escape(taskPath(tasks, parent.id))}</option>`).join('')}
      </select></label>
      <details class="event-options"><summary>Más opciones</summary><div>
        <label>Calendario<select name="calendar" ${task.parentId ? 'disabled' : ''}>${calendars.map(item => `<option value="${item.id}" ${item.id === calendar ? 'selected' : ''}>${item.name}</option>`).join('')}</select></label>
        ${taskFields ? `<div class="form-row task-only"><label>Tiempo estimado (h)<input type="number" name="estimate" min="0.25" max="40" step="any" value="${task.estimate ? task.estimate / 60 : ''}" placeholder="2"></label>
        <label>Prioridad<select name="priority"><option value="">Normal</option>
          ${([3, 1] as const).map(rank => `<option value="${rank}" ${task.priority === rank ? 'selected' : ''}>${priorityLabels[rank]}</option>`).join('')}</select></label></div>` : ''}
      </div></details>
      <p class="form-error" role="alert"></p>
      <div class="dialog-actions">
        ${editing ? `<button class="danger outline" type="button" data-action="delete-task" data-id="${task.id}">Eliminar${inside ? ` (y ${plural(inside, 'elemento', 'elementos')} dentro)` : ''}</button>` : '<button class="outline" type="button" data-action="close-dialog">Cancelar</button>'}
        <button class="primary">${editing ? 'Guardar' : 'Crear'}</button>
      </div>
    </form>`;
  dialog.showModal();
  dialog.querySelector<HTMLInputElement>('input[name="title"]')?.focus();
}
function proposal() {
  if (!pending) return '';
  const original = events.find(event => event.id === pending?.targetId);
  const otherEvents = events.filter(event => event.id !== pending?.targetId);
  const overlapping = otherEvents.find(event => event.id === pending?.overlapWith);
  const blocked = Boolean(original?.locked);
  const stale = Boolean(pending.overlapWith && (!original || !overlapping || !overlaps(original, overlapping)));
  const busy = conflicts(otherEvents, pending, priorities);
  const past = isPastStart(pending);
  const latest = latestFor(pending, original);
  const late = Boolean(latest && pending.date > latest);
  const alternative = (busy.length || past) && !pending.overlapWith && !blocked ? nextSlot(otherEvents, pending, currentTime(), latest) : undefined;
  const update = Boolean(pending.targetId);
  const fromMail = update && pending.source === 'mail';
  const missing = update && !original;
  const confirmLabel = update ? 'Confirmar cambio' : 'Confirmar';
  const alternativeLabel = pending.source === 'manual' ? 'Guardar en este hueco' : 'Usar hueco';
  const actions = busy.length || past
    ? `${alternative ? `<button class="primary" data-action="alternative">${alternativeLabel}</button>` : ''}
       ${fromMail && !past && !late ? '<button class="outline" data-action="accept-overlap">Aceptar con solape</button>' : ''}`
    : `<button class="primary" data-action="confirm">${confirmLabel}</button>`;
  const warning = missing || blocked || stale || past || late || busy.length > 0;
  const status = missing ? 'Evento original no disponible' : blocked ? 'Horario bloqueado' :
    stale ? 'El solape ya no está disponible' : past ? 'Ese horario ya ha pasado' : late ? 'El horario supera la fecha límite' : busy.length ? 'Hay un conflicto' :
    overlapping ? 'Propuesta para resolver el solape' : 'Horario disponible';
  return `<section class="proposal" aria-label="${update ? 'Propuesta de cambio de horario' : 'Propuesta de evento'}">
    <div class="proposal-title ${warning ? 'warning' : ''}">${icon(warning ? 'triangle-alert' : 'circle-check', 17)}
      <strong>${status}</strong></div>
    <strong class="proposal-event">${escape(pending.title)}</strong>
    ${blocked && original ? `<p>Desbloquea el horario en el detalle del evento para moverlo.</p><div>${eventSchedule(original)}</div>` : original ? `<dl class="change-times">
      <div><dt>Antes</dt><dd>${eventSchedule(original)}</dd></div>
      <div><dt>Después</dt><dd>${eventSchedule(pending)}</dd></div>
    </dl>` : `<div>${eventSchedule(pending)}</div>`}
    <div class="${pending.calendar} proposal-calendar"><span class="dot"></span>${calendarOf(pending.calendar).name}</div>
    ${overlapping && !stale && !blocked ? `<p class="slot-explanation">Se mantiene «${escape(overlapping.title)}» en su horario.</p>` : ''}
    ${(busy.length || past) && !missing && !blocked && !stale ? `<ul>${busy.map(event => `<li><strong>${escape(event.title)}</strong> · ${eventTime(event)}</li>`).join('')}</ul>
      <div class="slot-explanation">${alternative ? `Siguiente hueco <strong>${eventSchedule(alternative)}</strong>` : pending.overlapWith ? 'Vuelve a resolver el solape para revisar otro horario.' : 'No hay un hueco libre en los próximos 7 días.'}</div>` : ''}
    <div class="proposal-actions"><button class="outline" data-action="dismiss">${fromMail ? 'Volver al correo' : 'Descartar'}</button>${missing || blocked || stale || late ? '' : actions}</div>
  </section>`;
}
function eventChoices() {
  if (!moveSelection) return '';
  return `<section class="proposal move-choices" aria-label="Eventos para mover">
    ${moveSelection.events.map(event => `<button class="outline" data-move-event="${event.id}">
      <strong>${escape(event.title)}</strong><span>${eventSchedule(event)}</span>
    </button>`).join('')}
    <button class="outline" data-action="dismiss">Descartar</button>
  </section>`;
}
function axel() {
  return `<aside class="axel" aria-label="Axel, asistente">
    <div class="axel-header">${robot('tiny')}<div><h2>Axel</h2><p>Tu asistente de agenda</p></div>${btn('toggle-axel', 'Cerrar Axel', 'panel-right-close')}</div>
    <div class="conversation">
      <div class="assistant-welcome">${robot()}<div class="welcome-sparkle">${icon('sparkles', 19)}</div></div>
      <div class="bubble assistant greeting"><strong>¡Hola, Rafa!</strong><p>Dime qué quieres agendar, qué día y a qué hora.</p></div>
      <div class="quick-prompts"><span>Prueba con</span>${examples.map((example, i) => `<button data-example="${i}">${icon(i === 0 ? 'list-checks' : i === 2 || i === 4 ? 'briefcase-business' : 'book-open', 15)} ${example}</button>`).join('')}</div>
      ${messages.map(message => `<div class="bubble ${message.type}">${escape(message.text)}</div>`).join('')}
      ${eventChoices()}
      ${proposal()}
    </div>
    <div class="axel-input"><form id="axel-form"><label class="sr-only" for="axel-message">Mensaje para Axel</label><input id="axel-message" name="message" placeholder="Escribe a Axel…" maxlength="140" required><button class="primary" aria-label="Enviar mensaje">${icon('arrow-up', 18)}</button></form><small>${icon('sparkles', 13)} Axel está en modo demo</small></div>
  </aside>`;
}
function render() {
  const previousSchedule = root.querySelector('.schedule-scroll');
  const previousChat = root.querySelector('.conversation');
  root.innerHTML = `<header class="topbar"><button class="brand" data-action="agenda" aria-label="Axis, ir a agenda"><img src="${import.meta.env.BASE_URL}axis-logo.png" alt="Axis"></button>
    <div class="top-actions"><span class="today-label">${icon('calendar-days', 16)} ${cap(dateLabel(todayKey(), { weekday: 'long', day: 'numeric', month: 'long' }))}</span>${bell()}<button class="outline axel-toggle" data-action="toggle-axel" aria-pressed="${accentPanel}">${icon('sparkles', 16)} Axel</button></div>
    </header><div class="workspace ${accentPanel ? '' : 'without-axel'}">${sidebar()}${page === 'agenda' ? agenda() : page === 'inbox' ? inbox() : tasksPage()}${accentPanel ? axel() : ''}</div>`;
  root.querySelectorAll<HTMLInputElement>('input[data-partial]').forEach(input => { input.indeterminate = true; });
  const schedule = root.querySelector('.schedule-scroll');
  if (schedule && previousSchedule) {
    schedule.scrollLeft = previousSchedule.scrollLeft;
    schedule.scrollTop = previousSchedule.scrollTop;
  }
  const chat = root.querySelector('.conversation');
  if (chat && previousChat) chat.scrollTop = previousChat.scrollTop;
}
function scrollMessages() {
  requestAnimationFrame(() => {
    const chat = root.querySelector('.conversation');
    if (chat) chat.scrollTop = chat.scrollHeight;
  });
}
function showProposal(draft: Proposal) {
  moveSelection = undefined;
  pending = draft;
  accentPanel = true;
  render();
  scrollMessages();
}
function reply(text: string) {
  messages.push({ type: 'assistant', text });
  render();
  scrollMessages();
}
function proposeMove(event: Event, request: NonNullable<ReturnType<typeof parseAxelMove>>) {
  if (event.locked) {
    reply(`«${event.title}» tiene el horario bloqueado. Puedes desbloquearlo desde su detalle.`);
    return;
  }
  const { date = event.date, start = event.start, end = start + event.end - event.start } = request;
  if (end > dayEnd) {
    reply('El evento terminaría después de las 22:00. Prueba con una hora anterior o indica la hora de fin.');
    return;
  }
  showProposal({ targetId: event.id, source: 'axel', title: event.title, calendar: event.calendar, date, start, end, taskId: event.taskId });
}
function sendMessage(message: string) {
  if (!message.trim()) return;
  messages.push({ type: 'user', text: message.trim() });
  moveSelection = undefined;
  if (/^[¿\s]*(?:qu[eé]\s+(?:hago|deber[ií]a\s+hacer|tengo\s+que\s+hacer)|recomi[eé]ndame|organ[ií]zame)/iu.test(message)) {
    recommend();
    return;
  }
  const move = parseAxelMove(message, selected);
  if (move !== undefined) {
    pending = undefined;
    if (!move) {
      reply('Prueba con «Mueve la reunión de prácticas al viernes a las 12:00», «Mueve la reunión de prácticas del jueves a las 16:00» o «Cámbiame la reunión de prácticas al viernes» (mantiene la hora).');
      return;
    }
    const matching = findEventsToMove(events, move.title, move.fromDate);
    if (!matching.length) {
      const day = move.fromDate ? ` para el ${dateLabel(move.fromDate, { weekday: 'long', day: 'numeric', month: 'long' })}` : '';
      reply(`No encuentro «${move.title}»${day} en tu agenda. Revisa el título y el día del evento.`);
    } else if (matching.length === 1) {
      proposeMove(matching[0], move);
    } else {
      moveSelection = { request: move, events: matching };
      reply('Hay varios eventos que coinciden. Elige cuál quieres mover.');
    }
    return;
  }
  const draft = parseAxel(message, selected);
  if (draft) { showProposal(draft); return; }
  if (pending?.source === 'axel') pending = undefined;
  messages.push({ type: 'assistant', text: 'Prueba con «Tengo una tutoría el jueves a las 17:00». También puedes decir «el siguiente jueves», «el jueves 3» o «el 27/11». Las fechas explícitas y relativas se interpretan desde hoy; también puedes decir «hoy», «mañana» o «pasado mañana». Si omites el día, uso el seleccionado. Para indicar la duración, di «Estudiar mates el 3 de diciembre de 9 a 11». Si solo das la hora de inicio, reservo 1 hora. El horario va de 08:00 a 22:00.' });
  render();
  scrollMessages();
}
function confirmProposal(acceptOverlap = false) {
  if (!pending) return;
  const { targetId, overlapWith, ...draft } = pending;
  const original = events.find(event => event.id === targetId);
  if (draft.mailId && (resolvedChanges.includes(draft.mailId) || events.some(event => event.mailId === draft.mailId) || tasks.some(task => task.mailId === draft.mailId))) {
    pending = undefined;
    render();
    return;
  }
  const latest = latestFor(draft, original);
  if (isPastStart(draft) || (latest && draft.date > latest)) { render(); scrollMessages(); return; }
  if (draft.taskId && !original) {
    const task = tasks.find(item => item.id === draft.taskId);
    if (!task || task.done || taskPlanning(tasks, events, task).unreserved < draft.end - draft.start) {
      pending = undefined;
      reply('La planificación de esta tarea ha cambiado. Pide una nueva recomendación.');
      return;
    }
  }
  if (targetId && (!original || original.locked)) {
    render();
    return;
  }
  if (overlapWith) {
    const other = events.find(event => event.id === overlapWith);
    if (!original || !other || !overlaps(original, other)) {
      render();
      return;
    }
    const current = resolveOverlap(events, [original, other], priorities, currentTime(), deadlines());
    if (!current || current.id !== targetId || current.date !== draft.date || current.start !== draft.start || current.end !== draft.end) {
      pending = undefined;
      reply('La agenda cambió. Pulsa «Resolver solape» para revisar una propuesta nueva.');
      return;
    }
  }
  if (!(original && acceptOverlap && draft.source === 'mail') && conflicts(events.filter(event => event.id !== targetId), draft, priorities).length) {
    render();
    scrollMessages();
    return;
  }
  pending = undefined;
  if (matchMedia('(max-width: 900px)').matches) accentPanel = false;
  applyEvent(draft, original, acceptOverlap);
}
function applyEvent(draft: Draft, original?: Event, acceptOverlap = false) {
  if (original) {
    const { date, start, end } = draft;
    events = events.map(event => event.id === original.id ? { ...event, date, start, end } : event);
    if (draft.mailId) resolvedChanges = [...resolvedChanges, draft.mailId];
    messages.push({ type: 'assistant', text: `«${original.title}» se ha actualizado al ${eventSchedule(draft)}.` });
    if (acceptOverlap) messages.push({ type: 'assistant', text: 'Desde la agenda, pulsa «Resolver solape» para que busque un hueco.' });
  } else {
    events = [...events, { ...draft, id: crypto.randomUUID() }];
  }
  visible.add(draft.calendar);
  selected = draft.date;
  page = 'agenda';
  save();
  if (draft.source === 'axel' && !original) messages.push({ type: 'assistant', text: `«${draft.title}» está en tu agenda el ${dateLabel(draft.date, { weekday: 'long', day: 'numeric', month: 'long' })} de ${clock(draft.start)} a ${clock(draft.end)}.` });
  render();
  scrollMessages();
  notify(original ? 'Horario actualizado en la agenda' : 'Evento añadido a la agenda');
}
const eventSettings = (event?: Draft) => `<label>Prioridad<select name="priority">
  <option value="">Heredar del calendario${event ? ` (${priorityLabels[priorities[event.calendar]]})` : ''}</option>
  ${([3, 2, 1] as const).map(rank => `<option value="${rank}" ${event?.priority === rank ? 'selected' : ''}>${priorityLabels[rank]}</option>`).join('')}
  </select></label>
  <label class="event-lock"><input type="checkbox" name="locked" ${event?.locked ? 'checked' : ''}> Horario bloqueado</label>`;
function readEventSettings(data: FormData) {
  const rank = Number(data.get('priority'));
  const priority: Priority | undefined = rank === 1 || rank === 2 || rank === 3 ? rank : undefined;
  return { priority, locked: data.has('locked') };
}
const dialogHeader = (heading: string) => `<div class="dialog-head"><h2>${heading}</h2>${btn('close-dialog', 'Cerrar', 'x')}</div>`;
function openNew(date = selected, start = 10 * 60) {
  dialog.innerHTML = `${dialogHeader('Nuevo evento')}<form id="event-form">
    <label>Título<input name="title" required maxlength="80" placeholder="Nombre del evento"></label>
    <label>Calendario<select name="calendar">${calendars.map(calendar => `<option value="${calendar.id}">${calendar.name}</option>`).join('')}</select></label>
    <label>Fecha<input type="date" name="date" required value="${date}"></label>
    <div class="form-row"><label>Empieza<input type="time" name="start" required value="${clock(start)}"></label><label>Termina<input type="time" name="end" required value="${clock(Math.min(start + 60, dayEnd))}"></label></div>
    <details class="event-options"><summary>Más opciones</summary><div>${eventSettings()}</div></details>
    <p class="form-error" role="alert"></p><div class="dialog-actions"><button class="outline" type="button" data-action="close-dialog">Cancelar</button><button class="primary">Guardar evento</button></div></form>`;
  dialog.showModal();
}
function openPriorities() {
  dialog.innerHTML = `${dialogHeader('Prioridad de calendarios')}<p>Los eventos pueden heredar esta prioridad. Axel la usa para decidir qué evento flexible mover.</p>
    <form id="priority-form">${calendars.map(calendar => `<label class="priority-row ${calendar.id}"><span class="dot"></span><span>${calendar.name}</span><select name="${calendar.id}">
    ${([3, 2, 1] as const).map(rank => `<option value="${rank}" ${priorities[calendar.id] === rank ? 'selected' : ''}>${priorityLabels[rank]}</option>`).join('')}</select></label>`).join('')}
    <div class="dialog-actions"><button class="primary">Guardar prioridades</button></div></form>`;
  dialog.showModal();
}
function openEvent(id: string) {
  const event = events.find(item => item.id === id);
  if (!event) return;
  const other = conflicts(events.filter(item => item.id !== id), event, priorities);
  dialog.innerHTML = `${dialogHeader(escape(event.title))}
    <p class="${event.calendar} proposal-calendar"><span class="dot"></span>${calendarOf(event.calendar).name}</p>
    <p>${eventSchedule(event)}</p>
    ${other.length ? `<p class="warning">Coincide con ${other.map(item => escape(item.title)).join(', ')}.</p>` : ''}
    <form id="event-settings" data-id="${event.id}">
      ${eventSettings(event)}
      <div class="dialog-actions">
        <button class="danger outline" type="button" data-action="delete" data-id="${event.id}">Eliminar evento</button>
        ${other.length ? `<button class="outline" type="button" data-action="resolve-overlap" data-id="${event.id}">Resolver solape</button>` : ''}
        <button class="primary">Guardar</button>
      </div>
    </form>`;
  if (!dialog.open) dialog.showModal();
}
function openOverlaps(id?: string) {
  const firstDay = view === 'day' ? selected : weekStart(selected);
  const lastDay = view === 'day' ? selected : addDays(firstDay, 6);
  const scopedEvents = events.filter(event => event.date >= firstDay && event.date <= lastDay);
  const pairs = overlapPairs(scopedEvents).filter(pair => !id || pair.some(event => event.id === id));
  dialog.innerHTML = `${dialogHeader('Resolver solape')}
    <div class="overlap-list">${pairs.map(([first, second]) => {
      const bothLocked = first.locked && second.locked;
      return `<section class="overlap-pair">
        ${[first, second].map(event => `<div class="overlap-event"><strong>${escape(event.title)}</strong>
          <span>${eventSchedule(event)}</span>
          <span>${priorityLabels[eventPriority(event, priorities)]}${event.locked ? ' · Horario bloqueado' : ''}</span>
          ${bothLocked ? `<button class="outline" data-event="${event.id}">Editar «${escape(event.title)}»</button>` : ''}
        </div>`).join('')}
        ${bothLocked ? '<p class="warning">Ambos horarios están bloqueados. Elige qué evento desbloquear.</p>' :
          `<button class="primary" data-resolve-pair="${first.id},${second.id}">Ver propuesta de Axel</button>`}
      </section>`;
    }).join('') || '<p>Ya no hay solapes en esta vista.</p>'}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector<HTMLButtonElement>('[data-resolve-pair], [data-event], [data-action="close-dialog"]')?.focus();
}
function proposeResolution(firstId: string, secondId: string) {
  const first = events.find(event => event.id === firstId);
  const second = events.find(event => event.id === secondId);
  if (!first || !second || !overlaps(first, second) || (first.locked && second.locked)) {
    openOverlaps();
    return;
  }
  const slot = resolveOverlap(events, [first, second], priorities, currentTime(), deadlines());
  dialog.close();
  if (!slot) {
    pending = undefined;
    moveSelection = undefined;
    accentPanel = true;
    reply('No encuentro un hueco libre para el evento de menor prioridad entre los seis días anteriores y posteriores al solape, sin usar fechas pasadas ni superar la entrega.');
    return;
  }
  const other = slot.id === first.id ? second : first;
  const { id, title, calendar, date, start, end } = slot;
  showProposal({ title, calendar, date, start, end, targetId: id, source: 'axel', overlapWith: other.id });
  root.querySelector<HTMLButtonElement>('.proposal [data-action="confirm"]')?.focus({ preventScroll: true });
}

function navigate(action: string, button: HTMLButtonElement) {
  const restoreFocus = button.matches(':focus-visible');
  switch (action) {
    case 'agenda': case 'inbox': case 'tasks': page = action; break;
    case 'new-task': openTask({ kind: 'task' }); return;
    case 'alerts': alertsOpen = !alertsOpen; break;
    case 'dismiss-alerts':
      dismissedAlerts = [...new Set([...dismissedAlerts, ...activeAlerts().map(alert => alert.id)])];
      save();
      break;
    case 'delete-task': {
      const node = tasks.find(task => task.id === button.dataset.id);
      if (!node) break;
      const gone = new Set([node.id, ...descendantIds(tasks, node.id)]);
      const future = events.filter(event => event.taskId && gone.has(event.taskId) && !isPastStart(event));
      if (!window.confirm(`¿Eliminar «${node.title}» y sus elementos internos?${future.length ? ` También se eliminarán ${future.length} sesiones futuras asociadas.` : ''}`)) return;
      tasks = removeTask(tasks, node.id);
      const removedSessions = new Set(future.map(event => event.id));
      events = events.filter(event => !removedSessions.has(event.id)).map(event => event.taskId && gone.has(event.taskId) ? { ...event, taskId: undefined } : event);
      dialog.close();
      save();
      notify(node?.kind === 'group' ? 'Grupo eliminado' : 'Tarea eliminada');
      break;
    }
    case 'previous': case 'next': selected = addDays(selected, (action === 'next' ? 1 : -1) * (view === 'week' ? 7 : 1)); break;
    case 'today': selected = todayKey(); break;
    case 'week': case 'day': view = action; break;
    case 'toggle-axel': accentPanel = !accentPanel; break;
    case 'new': openNew(); return;
    case 'resolve-overlap': openOverlaps(button.dataset.id); return;
    case 'priorities': openPriorities(); return;
    case 'close-dialog': dialog.close(); return;
    case 'dismiss':
      moveSelection = undefined;
      if (pending?.targetId && pending.source === 'mail') {
        page = 'inbox';
        if (matchMedia('(max-width: 900px)').matches) accentPanel = false;
      }
      pending = undefined;
      break;
    case 'confirm': confirmProposal(); return;
    case 'accept-overlap': confirmProposal(true); return;
    case 'alternative': {
      if (pending && !pending.overlapWith && !events.some(event => event.id === pending?.targetId && event.locked)) {
        const alternative = nextSlot(events.filter(event => event.id !== pending?.targetId), pending, currentTime(), latestFor(pending, events.find(event => event.id === pending?.targetId)));
        if (alternative) {
          pending = { ...pending, ...alternative };
          if (pending.source === 'manual') {
            confirmProposal();
            return;
          }
        }
      }
      render();
      scrollMessages();
      return;
    }
    case 'delete':
      events = events.filter(event => event.id !== button.dataset.id);
      dialog.close();
      save();
      notify('Evento eliminado');
      break;
    default: return;
  }
  render();
  const target = root.querySelector<HTMLButtonElement>(`[data-action="${action}"]`);
  if (target && restoreFocus) target.focus();
}
document.addEventListener('click', event => {
  const button = (event.target as HTMLElement).closest<HTMLButtonElement>('button');
  if (alertsOpen && !(event.target as HTMLElement).closest('.alerts-wrap')) {
    alertsOpen = false;
    render();
  }
  if (!button) return;
  const data = button.dataset;
  if (data.action) navigate(data.action, button);
  else if (data.date) {
    selected = data.date;
    if (page === 'agenda') render();
  } else if (data.resolvePair) {
    const [first, second] = data.resolvePair.split(',');
    proposeResolution(first, second);
  } else if (data.taskToggle) {
    tasks = tasks.map(task => task.id === data.taskToggle ? { ...task, collapsed: !task.collapsed } : task);
    save();
    render();
    root.querySelector<HTMLButtonElement>(`[data-task-toggle="${data.taskToggle}"]`)?.focus();
  } else if (data.alertGo) {
    const alert = activeAlerts().find(item => item.id === data.alertGo);
    alertsOpen = false;
    if (!alert) { render(); return; }
    page = alert.target.page;
    if (alert.target.date) selected = alert.target.date;
    render();
    if (alert.target.eventId) openOverlaps(alert.target.eventId);
    if (alert.target.taskId) {
      const task = tasks.find(item => item.id === alert.target.taskId);
      if (task) {
        visible.add(task.calendar);
        const parents = new Set(ancestors(tasks, task.id).map(parent => parent.id));
        tasks = tasks.map(item => parents.has(item.id) ? { ...item, collapsed: false } : item);
        render();
        root.querySelector<HTMLElement>(`[data-task-edit="${task.id}"]`)?.focus();
      }
      if (alert.action === 'Ver recomendación') recommend(alert.target.taskId);
    }
  } else if (data.alertDismiss) {
    dismissedAlerts = [...dismissedAlerts, data.alertDismiss];
    save();
    render();
    root.querySelector<HTMLButtonElement>('[data-alert-go], [data-action="alerts"]')?.focus();
  } else if (data.recommend) {
    recommend(data.recommend);
  } else if (data.mailTask) {
    const item = mail.find(message => message.id === data.mailTask);
    if (!item || !mailNeedsAction(item) || item.targetId) return;
    const group = tasks.find(task => task.id === item.groupId);
    openTask({ kind: 'task', title: item.title, calendar: group?.calendar ?? item.calendar, parentId: group?.id,
      due: item.due ?? item.date, estimate: item.estimate ?? item.end - item.start, mailId: item.id },
      `Axel ha preparado esta tarea a partir del correo de ${item.sender}. Revísala antes de guardarla.`);
  } else if (data.taskAdd) {
    const parent = tasks.find(task => task.id === data.taskAdd);
    openTask({ kind: 'task', parentId: data.taskAdd, calendar: parent?.calendar });
  } else if (data.taskEdit) {
    const node = tasks.find(task => task.id === data.taskEdit);
    if (node) openTask(node);
  } else if (data.event) openEvent(data.event);
  else if (data.example !== undefined) sendMessage(examples[Number(data.example)]);
  else if (data.slot) {
    const [date, start] = data.slot.split(',');
    openNew(date, Number(start));
  } else if (data.moveEvent && moveSelection) {
    const event = events.find(item => item.id === data.moveEvent);
    const request = moveSelection.request;
    moveSelection = undefined;
    if (event) proposeMove(event, request);
    else reply('Ese evento ya no está en tu agenda.');
  } else if (data.mail) {
    const item = mail.find(message => message.id === data.mail);
    if (!item || !mailNeedsAction(item)) return;
    const original = events.find(event => event.id === item.targetId);
    showProposal({ title: original?.title ?? item.title, calendar: original?.calendar ?? item.calendar,
      date: item.date, start: item.start, end: item.end, source: 'mail', mailId: item.id, targetId: item.targetId });
    root.querySelector<HTMLButtonElement>('.proposal button')?.focus({ preventScroll: true });
  }
});
document.addEventListener('change', event => {
  const input = event.target as HTMLInputElement;
  if (input.dataset.taskDone) {
    const id = input.dataset.taskDone;
    const previouslyDone = new Set(tasks.filter(task => task.done).map(task => task.id));
    tasks = setDone(tasks, id, input.checked);
    const completed = tasks.filter(task => task.done && !previouslyDone.has(task.id));
    const future = completed.flatMap(task => bookedSessions(events, task.id)).filter(event => !isPastStart(event));
    if (future.length && window.confirm(`¿Liberar ${future.length} sesiones futuras de las tareas que acabas de completar?`)) {
      const ids = new Set(future.map(event => event.id));
      events = events.filter(event => !ids.has(event.id));
    }
    save();
    render();
    root.querySelector<HTMLInputElement>(`[data-task-done="${id}"]`)?.focus();
    return;
  }
  if (input.name === 'show-done') {
    showDone = input.checked;
    render();
    root.querySelector<HTMLInputElement>('input[name="show-done"]')?.focus();
    return;
  }
  if (input.name === 'task-parent') {
    // A nested node lives in its parent's calendar.
    const parent = tasks.find(task => task.id === input.value);
    const calendarSelect = input.form?.elements.namedItem('calendar') as HTMLSelectElement | null;
    if (calendarSelect) {
      if (parent) calendarSelect.value = parent.calendar;
      calendarSelect.disabled = Boolean(parent);
    }
    return;
  }
  const calendar = input.dataset.calendar as CalendarId | undefined;
  if (!calendar) return;
  if (input.checked) visible.add(calendar);
  else visible.delete(calendar);
  const hadFocus = input === document.activeElement;
  render();
  if (hadFocus) root.querySelector<HTMLInputElement>(`[data-calendar="${calendar}"]`)?.focus();
});
document.addEventListener('submit', event => {
  const form = event.target as HTMLFormElement;
  const data = new FormData(form);
  event.preventDefault();
  if (form.id === 'axel-form') {
    sendMessage(String(data.get('message')));
    root.querySelector<HTMLInputElement>('#axel-message')?.focus({ preventScroll: true });
  } else if (form.id === 'priority-form') {
    for (const { id } of calendars) {
      const rank = Number(data.get(id));
      if (rank === 1 || rank === 2 || rank === 3) priorities[id] = rank;
    }
    save();
    dialog.close();
    render();
    notify('Prioridades guardadas');
  } else if (form.id === 'task-form') {
    const title = String(data.get('title')).trim();
    if (!title) {
      form.querySelector('.form-error')!.textContent = 'Escribe un título.';
      return;
    }
    const parentId = String(data.get('task-parent') || '') || undefined;
    const parent = tasks.find(task => task.id === parentId);
    const kind = data.get('kind') === 'group' ? 'group' : 'task';
    const hoursText = String(data.get('estimate') || '');
    const rank = Number(data.get('priority'));
    const fields = {
      title, kind, parentId, calendar: parent?.calendar ?? (data.get('calendar') as CalendarId),
      due: kind === 'task' ? String(data.get('due') || '') || undefined : undefined,
      estimate: kind === 'task' && hoursText ? Math.round(Number(hoursText) * 60) || undefined : undefined,
      priority: kind === 'task' && (rank === 1 || rank === 2 || rank === 3) ? rank : undefined,
    } satisfies Partial<TaskNode>;
    const mailId = String(data.get('mail-id') || '') || undefined;
    const id = form.dataset.id;
    if (id) tasks = updateTask(tasks, id, fields);
    else {
      tasks = reconcileTasks([...tasks, { ...fields, mailId, id: crypto.randomUUID() }]);
      if (parent?.collapsed) tasks = updateTask(tasks, parent.id, { collapsed: false });
    }
    save();
    dialog.close();
    page = 'tasks';
    visible.add(fields.calendar);
    render();
    notify(id ? 'Cambios guardados' : kind === 'group' ? 'Grupo creado' : 'Tarea creada');
  } else if (form.id === 'event-settings') {
    events = events.map(item => item.id === form.dataset.id ? { ...item, ...readEventSettings(data) } : item);
    save();
    dialog.close();
    render();
    notify('Ajustes del evento guardados');
  } else if (form.id === 'event-form') {
    const readTime = (key: string) => {
      const [hour, minute] = String(data.get(key)).split(':').map(Number);
      return hour * 60 + minute;
    };
    const start = readTime('start');
    const end = readTime('end');
    const title = String(data.get('title')).trim();
    if (!title || !Number.isFinite(start + end) || start < dayStart || end > dayEnd || end <= start) {
      form.querySelector('.form-error')!.textContent = 'Introduce un título y un intervalo válido entre las 08:00 y las 22:00.';
      return;
    }
    const draft: Draft = {
      title, date: String(data.get('date')), start, end,
      calendar: data.get('calendar') as CalendarId, source: 'manual', ...readEventSettings(data),
    };
    dialog.close();
    if (conflicts(events, draft, priorities).length) {
      showProposal(draft);
      root.querySelector<HTMLButtonElement>('.proposal .outline')?.focus({ preventScroll: true });
    } else {
      applyEvent(draft);
    }
  }
});
save();
render();
// Refresh at midnight, without interrupting an active dialog or input.
let lastDate = todayKey();
window.setInterval(() => {
  const today = todayKey();
  if (dialog.open || root.querySelector('#axel-message:focus')) return;
  if (today !== lastDate) {
    if (selected === lastDate) selected = today;
    lastDate = today;
    render();
  }
}, 30_000);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && alertsOpen) {
    alertsOpen = false;
    render();
    root.querySelector<HTMLButtonElement>('[data-action="alerts"]')?.focus();
  }
});
// Surface the most urgent alert on arrival, so important things are not missed.
const urgent = activeAlerts().filter(alert => alert.level === 'high');
if (urgent.length) notify(`${plural(urgent.length, 'aviso importante', 'avisos importantes')}. ${urgent[0].text}`);
