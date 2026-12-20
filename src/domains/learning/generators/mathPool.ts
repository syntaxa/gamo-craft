import { makeId } from '../../../shared/lib/id';
import { randomInt } from '../../../shared/lib/rng';
import type { MathTask } from '../model';

export function drawMathTasks(pool: Omit<MathTask, 'id'>[], count: number): MathTask[] {
  return Array.from({ length: Math.min(count, pool.length) }, () => {
    const index = randomInt(0, pool.length - 1);
    const task = pool[index]!;
    pool.splice(index, 1);
    return { ...task, id: makeId('task') };
  });
}
