import type { MathLessonLevel, MathTask } from '../model';
import { drawMathTasks } from './mathPool';

export function generateAddTasks(level: MathLessonLevel, count: number): MathTask[] {
  const maxValue = level === 'bronze' ? 40 : 20;
  const maxSum = level === 'A' ? 10 : maxValue;
  const pool: Omit<MathTask, 'id'>[] = [];
  for (let a = 1; a < maxSum; a += 1) {
    for (let b = 1; b <= maxSum - a; b += 1) {
      pool.push({ operation: 'add', a, b, answer: a + b, maxValue, level });
    }
  }
  return drawMathTasks(pool, count);
}
