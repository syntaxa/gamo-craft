import type { LessonLevel, MathTask } from '../model';
import { drawMathTasks } from './mathPool';

export function generateSubTasks(level: LessonLevel, count: number): MathTask[] {
  const maxOperand = level === 'A' ? 10 : 20;
  const pool: Omit<MathTask, 'id'>[] = [];
  for (let a = 1; a <= maxOperand; a += 1) {
    for (let b = 1; b <= a; b += 1) {
      pool.push({ operation: 'sub', a, b, answer: a - b, maxValue: 20, level });
    }
  }
  return drawMathTasks(pool, count);
}
