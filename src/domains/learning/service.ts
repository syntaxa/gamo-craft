import { generateAddTasks } from './generators/mathAdd';
import { generateSubTasks } from './generators/mathSub';
import { generateSilverTasks } from './generators/mathSilver';
import {
  evaluateLetterGapLesson,
  evaluateOrthographyLesson,
  generateLetterGapLesson,
  generateOrthographyLesson,
} from './generators/orthography';
import type { LessonLevel, LetterGapTask, MathTask, OrthographyTask } from './model';

function alternateMathTasks(first: MathTask[], second: MathTask[]): MathTask[] {
  return first.flatMap((task, index) => {
    const next = second[index];
    return next ? [task, next] : [task];
  });
}

export function generateMathLesson(level: LessonLevel, count = 5): MathTask[] {
  const size = Math.floor(count);
  const additions = generateAddTasks(level, Math.ceil(size / 2));
  const subtractions = generateSubTasks(level, Math.min(Math.floor(size / 2), additions.length));
  return alternateMathTasks(additions, subtractions);
}

export function generateBronzeMathLesson(count = 5): MathTask[] {
  return generateAddTasks('bronze', count);
}

export function generateSilverMathLesson(count = 5): MathTask[] {
  const size = Math.floor(count);
  const multiplications = generateSilverTasks('mul', Math.ceil(size / 2));
  const divisions = generateSilverTasks('div', Math.floor(size / 2));
  return alternateMathTasks(multiplications, divisions);
}

export function evaluateLesson(
  tasks: MathTask[],
  answers: Record<string, number>,
): { correct: number; total: number; accuracy: number } {
  const correct = tasks.filter((t) => answers[t.id] === t.answer).length;
  const total = tasks.length;
  const accuracy = total > 0 ? correct / total : 0;
  return { correct, total, accuracy };
}

export function calculateMathLessonReward(
  result: Pick<ReturnType<typeof evaluateLesson>, 'correct' | 'accuracy'>,
  mode: 'basic' | 'bronze' | 'silver',
): number {
  const correctAnswerReward = mode === 'bronze' ? 4 : mode === 'silver' ? 20 : 2;
  const accuracyBonus = mode === 'bronze' ? 30 : mode === 'silver' ? 50 : 10;
  return result.correct * correctAnswerReward + (result.accuracy >= 0.8 ? accuracyBonus : 0);
}

export function calculateOrthographyCardReward(baseReward: number, mistakes: number): number {
  if (mistakes >= 3) return 0;
  if (mistakes === 2) return Math.round(baseReward * 0.7);
  if (mistakes === 1) return Math.round(baseReward * 0.9);
  return Math.max(0, Math.round(baseReward));
}

export function calculateLegendaryCardReward(
  result: Pick<ReturnType<typeof evaluateLetterGapLesson>, 'correct' | 'total'>,
  baseReward = 150,
): number {
  const total = Math.max(1, result.total);
  return Math.max(0, Math.round(baseReward * (result.correct / total)));
}

export { generateOrthographyLesson, evaluateOrthographyLesson, generateLetterGapLesson, evaluateLetterGapLesson };
export type { OrthographyTask, LetterGapTask };
