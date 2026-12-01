import { defaultPriorities, seedEvents } from './domain';
import { reconcileTasks, seedTasks } from './tasks';

/** A fresh in-memory copy of the complete original demo. */
export function initialDemoState() {
  return {
    events: seedEvents.map(event => ({ ...event })),
    priorities: { ...defaultPriorities },
    resolvedChanges: [] as string[],
    tasks: reconcileTasks(seedTasks.map(task => ({ ...task }))),
    dismissedAlerts: [] as string[],
  };
}
