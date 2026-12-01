import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
async function load(path, imports = {}) {
  const source = await readFile(new URL('../src/' + path + '.ts', import.meta.url), 'utf8');
  let code = stripTypeScriptTypes(source);
  for (const [name, url] of Object.entries(imports)) {
    code = code.replaceAll('"' + name + '"', JSON.stringify(url)).replaceAll("'" + name + "'", JSON.stringify(url));
  }
  const url = 'data:text/javascript;base64,' + Buffer.from(code).toString('base64');
  return [await import(url), url];
}
const [d, domainUrl] = await load('domain');
const [t, tasksUrl] = await load('tasks', { './domain': domainUrl });
const [demo] = await load('demo', { './domain': domainUrl, './tasks': tasksUrl });
const now = { date: '2026-12-01', minute: 617 };
const event = (id, start, end, fields = {}) => ({ id, title: id, date: now.date, calendar: 'uni', source: 'manual', start, end, ...fields });
const task = (id, fields = {}) => ({ id, title: id, kind: 'task', calendar: 'uni', due: now.date, ...fields });

test('real date, relative input, and selected day fallback', () => {
  assert.equal(d.weekStart(now.date), '2026-11-30');
  assert.equal(d.parseAxel('Tutoría mañana a las 17:00', '2026-11-01', now.date).date, '2026-12-02');
  assert.equal(d.parseAxel('Tutoría pasado mañana a las 17:00', '2026-11-01', now.date).date, '2026-12-03');
  assert.equal(d.parseAxel('Tutoría el jueves a las 17:00', '2026-11-01', now.date).date, '2026-12-03');
  assert.equal(d.parseAxel('Tutoría a las 17:00', '2026-11-01', now.date).date, '2026-11-01');
  assert.equal(d.parseAxelMove('Mueve la tutoría a mañana', '2026-11-01', now.date).date, '2026-12-02');
});
test('alternative and conflict resolution exclude past slots', () => {
  const fixed = event('fixed', 540, 660, { locked: true });
  const flex = event('flex', 570, 630);
  const slot = d.resolveOverlap([fixed, flex], [fixed, flex], d.defaultPriorities, now);
  assert.ok(slot && !d.isPastStart(slot, now));
  assert.equal(slot.start, 660);
  assert.equal(d.nextSlot([], flex, now).start, 630);
  assert.equal(d.nextSlot([], flex, now, '2026-11-30'), undefined);
});
test('partial booking produces another recommendation, not completion', () => {
  const x = task('x', { estimate: 240 });
  const booked = event('booked', 720, 840, { taskId: x.id });
  assert.deepEqual(t.taskPlanning([x], [booked], x, now), { remaining: 240, reserved: 120, unreserved: 120 });
  const rec = t.recommendSessions([x], [booked], now)[0];
  assert.ok(rec && rec.start >= 630);
  assert.equal(rec.end - rec.start, 120);
  const other = event('other', rec.start, rec.end, { taskId: x.id });
  assert.equal(t.recommendSessions([x], [booked, other], now).length, 0);
});
test('past sessions do not count as future reserved time', () => {
  const x = task('x', { estimate: 120 });
  assert.equal(t.taskPlanning([x], [event('old', 540, 600, { taskId: x.id })], x, now).reserved, 0);
});
test('nested groups propagate completion and new subtasks reopen parents', () => {
  const p = task('p');
  const g = task('g', { kind: 'group', parentId: 'p' });
  const x = task('x', { parentId: 'g' });
  let nodes = t.setDone([p, g, x], 'x', true);
  assert.equal(nodes.find(n => n.id === 'p').done, true);
  nodes = t.reconcileTasks([...nodes, task('y', { parentId: 'g' })]);
  assert.equal(nodes.find(n => n.id === 'p').done, false);
  assert.deepEqual(t.progress(nodes, 'p'), { done: 1, total: 2 });
  nodes = t.removeTask(nodes, 'y');
  assert.equal(nodes.find(n => n.id === 'p').done, true);
});

test('demo resets all changes and restores actionable mail', () => {
  const initial = demo.initialDemoState();
  const baseline = demo.initialDemoState();
  initial.events.splice(0, 1);
  initial.events[0].title = 'Changed';
  initial.events.push(event('mail-event', 900, 960, { mailId: 'plan' }));
  initial.tasks = t.removeTask(initial.tasks, 'task-redes');
  initial.tasks.push(task('mail-task', { mailId: 'redes-p5' }));
  initial.tasks[0].title = 'Changed';
  initial.priorities.uni = 1;
  initial.resolvedChanges.push('practice-rescheduled');
  initial.dismissedAlerts.push('test');
  const reset = demo.initialDemoState();
  assert.deepEqual(reset, baseline);
  assert.ok(reset.tasks.some(t => t.id === 'task-redes'));
  assert.ok(reset.tasks.some(t => t.id === 'task-bd'));
  for (const item of d.mail) {
    assert.ok(!reset.tasks.some(t => t.mailId === item.id));
    assert.ok(!reset.events.some(e => e.mailId === item.id));
    if (item.targetId) assert.ok(reset.events.some(e => e.id === item.targetId));
  }
  assert.equal(d.demoDay, d.todayKey());
});
