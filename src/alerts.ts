import { addDays, currentTime, dateLabel, overlapPairs } from './domain';
import type { Event } from './domain';
import { daysUntil, dueLabel, openTasks, taskPlanning, durationLabel } from './tasks';
import type { TaskNode } from './tasks';

export type AlertLevel = 'high' | 'medium' | 'info';
export type AlertTarget = { page: 'tasks' | 'inbox' | 'agenda'; date?: string; eventId?: string; taskId?: string };
export type Alert = { id: string; level: AlertLevel; text: string; action: string; target: AlertTarget };
type PendingMail = { id: string; sender: string; title: string; change: boolean };

const rank: Record<AlertLevel, number> = { high: 0, medium: 1, info: 2 };

/**
 * Builds the alert list from the current state. Ids depend on the situation (deadline, times...),
 * so a dismissed alert comes back if things change. Routine items are grouped to avoid noise.
 */
export function computeAlerts(tasks: TaskNode[], events: Event[], pendingMail: PendingMail[], now = currentTime()): Alert[] {
  const today = now.date;
  const alerts: Alert[] = [];
  for (const task of openTasks(tasks)) {
    if (!task.due) continue;
    const days = daysUntil(task.due, today);
    const { unreserved } = taskPlanning(tasks, events, task, now);
    if (days < 0) {
      alerts.push({ id: `late:${task.id}:${task.due}`, level: 'high', text: `«${task.title}» ${dueLabel(task.due, today).toLowerCase()}.`,
        action: 'Ver tarea', target: { page: 'tasks', taskId: task.id } });
    } else if (days <= 2 && unreserved > 0) {
      alerts.push({ id: `unplanned:${task.id}:${task.due}:${days}:${unreserved}`, level: days <= 1 ? 'high' : 'medium',
        text: `«${task.title}» ${dueLabel(task.due, today).toLowerCase()} y te quedan ${durationLabel(unreserved)} sin reservar.`,
        action: 'Ver recomendación', target: { page: 'tasks', taskId: task.id } });
    }
  }
  for (const item of pendingMail.filter(item => item.change)) {
    alerts.push({ id: `mail:${item.id}`, level: 'high', text: `${item.sender}: ${item.title.toLowerCase()}.`, action: 'Revisar', target: { page: 'inbox' } });
  }
  const proposals = pendingMail.filter(item => !item.change);
  if (proposals.length) {
    alerts.push({ id: `mails:${proposals.map(item => item.id).sort().join(',')}`, level: 'info',
      text: proposals.length === 1 ? `Tienes un correo con una propuesta por revisar: «${proposals[0].title}».` : `Tienes ${proposals.length} correos con propuestas por revisar.`,
      action: 'Ir al correo', target: { page: 'inbox' } });
  }
  const week = events.filter(event => (event.date > today || (event.date === today && event.end > now.minute)) && event.date <= addDays(today, 6));
  for (const [first, second] of overlapPairs(week)) {
    alerts.push({ id: `overlap:${first.id}:${second.id}:${first.date}:${first.start}:${second.start}`, level: 'medium',
      text: `«${first.title}» y «${second.title}» se solapan el ${dateLabel(first.date, { weekday: 'long', day: 'numeric' })}.`,
      action: 'Resolver', target: { page: 'agenda', date: first.date, eventId: first.id } });
  }
  return alerts.sort((a, b) => rank[a.level] - rank[b.level]);
}
