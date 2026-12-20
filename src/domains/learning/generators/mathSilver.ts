import type { MathTask } from '../model';
import { drawMathTasks } from './mathPool';

const LOWER = 2;
const UPPER = 9;
const MAX_PRODUCT = 20;

export function generateSilverTasks(operation: 'mul' | 'div', count: number): MathTask[] {
  const pool: Omit<MathTask, 'id'>[] = [];
  for (let left = LOWER; left <= UPPER; left += 1) {
    for (let right = LOWER; right <= UPPER && left * right <= MAX_PRODUCT; right += 1) {
      const product = left * right;
      const a = operation === 'mul' ? left : product;
      const answer = operation === 'mul' ? product : left;
      pool.push({ operation, a, b: right, answer, maxValue: MAX_PRODUCT, level: 'silver' });
    }
  }
  return drawMathTasks(pool, count);
}
