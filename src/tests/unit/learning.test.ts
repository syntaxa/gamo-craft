import { describe, expect, it, vi } from 'vitest';
import orthographyProgram from '../../content/learning/orthography-1.v1.json';
import {
  buildOrthographyDistractors,
  evaluateLetterGapLesson,
  generateLetterGapLesson,
  generateOrthographyLesson,
} from '../../domains/learning/generators/orthography';
import {
  calculateLegendaryCardReward,
  calculateMathLessonReward,
  calculateOrthographyCardReward,
  evaluateLesson,
  evaluateOrthographyLesson,
  generateBronzeMathLesson,
  generateMathLesson,
  generateSilverMathLesson,
} from '../../domains/learning/service';

describe('math-1 lesson generation', () => {
  it.each([
    ['basic A', () => generateMathLesson('A', 5)],
    ['basic B', () => generateMathLesson('B', 5)],
    ['basic C', () => generateMathLesson('C', 5)],
    ['bronze', () => generateBronzeMathLesson(5)],
    ['silver', () => generateSilverMathLesson(5)],
  ] as const)('generates five different expressions for %s even with repeated random draws', (_, generate) => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0);
    try {
      const tasks = generate();
      const expressions = tasks.map(({ operation, a, b }) => `${operation}:${a}:${b}`);

      expect(expressions).toHaveLength(5);
      expect(new Set(expressions).size).toBe(5);
    } finally {
      random.mockRestore();
    }
  });

  it('stops when the silver expression pool is exhausted', () => {
    const tasks = generateSilverMathLesson(100);
    const expressions = tasks.map(({ operation, a, b }) => `${operation}:${a}:${b}`);

    expect(expressions).toHaveLength(50);
    expect(new Set(expressions).size).toBe(50);
  });

  it('generates addition and subtraction tasks within the MVP bounds', () => {
    const tasks = generateMathLesson('C', 20);

    expect(tasks).toHaveLength(20);
    for (const task of tasks) {
      expect(task.a).toBeGreaterThanOrEqual(1);
      expect(task.a).toBeLessThanOrEqual(20);
      expect(task.b).toBeGreaterThanOrEqual(1);
      expect(task.b).toBeLessThanOrEqual(20);
      expect(task.answer).toBe(task.operation === 'add' ? task.a + task.b : task.a - task.b);
      expect(task.answer).toBeGreaterThanOrEqual(0);
      expect(task.answer).toBeLessThanOrEqual(20);
      if (task.operation === 'sub') {
        expect(task.a).toBeGreaterThanOrEqual(task.b);
      }
    }
  });

  it('evaluates answers deterministically', () => {
    const tasks = generateMathLesson('A', 2);
    const result = evaluateLesson(tasks, {
      [tasks[0]!.id]: tasks[0]!.answer,
      [tasks[1]!.id]: tasks[1]!.answer + 1,
    });

    expect(result).toEqual({ correct: 1, total: 2, accuracy: 0.5 });
  });

  it('generates bronze math as addition up to 40 and calculates the boosted reward', () => {
    const tasks = generateBronzeMathLesson(20);

    expect(tasks).toHaveLength(20);
    for (const task of tasks) {
      expect(task.operation).toBe('add');
      expect(task.maxValue).toBe(40);
      expect(task.level).toBe('bronze');
      expect(task.a).toBeGreaterThanOrEqual(1);
      expect(task.b).toBeGreaterThanOrEqual(1);
      expect(task.answer).toBe(task.a + task.b);
      expect(task.answer).toBeLessThanOrEqual(40);
    }

    expect(calculateMathLessonReward({ correct: 5, accuracy: 1 }, 'bronze')).toBe(50);
    expect(calculateMathLessonReward({ correct: 4, accuracy: 0.8 }, 'bronze')).toBe(46);
    expect(calculateMathLessonReward({ correct: 3, accuracy: 0.6 }, 'bronze')).toBe(12);
    expect(calculateMathLessonReward({ correct: 5, accuracy: 1 }, 'basic')).toBe(20);
  });

  it('generates silver math as multiplication and division up to 20 with alternating operations', () => {
    const tasks = generateSilverMathLesson(20);

    expect(tasks).toHaveLength(20);
    for (const [index, task] of tasks.entries()) {
      const kind = index % 2 === 0 ? 'mul' : 'div';
      expect(task.operation).toBe(kind);
      expect(task.level).toBe('silver');
      expect(task.maxValue).toBe(20);
      expect(task.b).toBeGreaterThanOrEqual(2);
      expect(task.b).toBeLessThanOrEqual(9);
      expect(task.a).toBeGreaterThanOrEqual(2);
      expect(task.a).toBeLessThanOrEqual(20);
      if (task.operation === 'mul') {
        expect(task.a).toBeLessThanOrEqual(9);
        expect(task.answer).toBe(task.a * task.b);
        expect(task.answer).toBeLessThanOrEqual(20);
      } else {
        expect(task.a % task.b).toBe(0);
        expect(task.answer).toBe(task.a / task.b);
        expect(task.answer).toBeGreaterThanOrEqual(2);
        expect(task.answer).toBeLessThanOrEqual(9);
      }
    }
  });

  it('calculates the silver math reward up to 150 coins with accuracy bonus at 80%+', () => {
    expect(calculateMathLessonReward({ correct: 5, accuracy: 1 }, 'silver')).toBe(150);
    expect(calculateMathLessonReward({ correct: 4, accuracy: 0.8 }, 'silver')).toBe(130);
    expect(calculateMathLessonReward({ correct: 3, accuracy: 0.6 }, 'silver')).toBe(60);
  });
});

describe('orthography-1 task invariants', () => {
  it.each(['A', 'B', 'C'] as const)('fills a %s lesson with different words', (level) => {
    for (const seed of [7, 42, 2026]) {
      const tasks = generateOrthographyLesson(level, 10, seed);
      const words = tasks.map((task) => task.options[task.correctOptionIndex].trim().toLowerCase());

      expect(words).toHaveLength(10);
      expect(new Set(words).size).toBe(10);
    }
  });

  it('uses another spelling rule when the selected rule has no eligible words', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.99999);
    try {
      const tasks = generateOrthographyLesson('A', 3);

      expect(tasks).toHaveLength(3);
      expect(new Set(tasks.map((task) => task.word)).size).toBe(3);
    } finally {
      random.mockRestore();
    }
  });

  it('generates seeded choice_3 tasks with one correct option and two valid distractors', () => {
    const tasks = generateOrthographyLesson('A', 3, 42);
    const dictionaryWords = new Set(orthographyProgram.lexicon.map((entry) => entry.correct));

    expect(tasks).toHaveLength(3);
    for (const task of tasks) {
      expect(task.type).toBe('choice_3');
      expect(task.options).toHaveLength(3);
      expect(new Set(task.options).size).toBe(3);
      expect(task.options[task.correctOptionIndex]).toBe(task.word);

      const distractors = task.options.filter((option) => option !== task.word);
      expect(distractors).toHaveLength(2);
      for (const distractor of distractors) {
        expect(dictionaryWords.has(distractor)).toBe(false);
      }
    }
  });

  it('does not emit distractors that are dictionary-correct words', () => {
    const dictionaryWords = new Set(orthographyProgram.lexicon.map((entry) => entry.correct));
    const distractors = buildOrthographyDistractors('жираф', 'zhi_shi');

    expect(distractors.length).toBeGreaterThanOrEqual(1);
    for (const distractor of distractors) {
      expect(distractor).not.toBe('жираф');
      expect(dictionaryWords.has(distractor)).toBe(false);
    }
  });

  it('evaluates choice answers and applies orthography card reward penalties', () => {
    const tasks = generateOrthographyLesson('A', 3, 7);
    const result = evaluateOrthographyLesson(tasks, {
      [tasks[0]!.id]: tasks[0]!.correctOptionIndex,
      [tasks[1]!.id]: tasks[1]!.correctOptionIndex,
      [tasks[2]!.id]: (tasks[2]!.correctOptionIndex + 1) % 3,
    });

    expect(result).toEqual({ correct: 2, total: 3, accuracy: 2 / 3 });
    expect(calculateOrthographyCardReward(20, 0)).toBe(20);
    expect(calculateOrthographyCardReward(20, 1)).toBe(18);
    expect(calculateOrthographyCardReward(20, 2)).toBe(14);
    expect(calculateOrthographyCardReward(20, 3)).toBe(0);
  });
});

describe('orthography-legendary letter_gap tasks', () => {
  it('generates forty different words even with repeated random draws', () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0);
    try {
      const tasks = generateLetterGapLesson(40);
      const words = tasks.map((task) => task.word.trim().toLowerCase());

      expect(words).toHaveLength(40);
      expect(new Set(words).size).toBe(40);
    } finally {
      random.mockRestore();
    }
  });

  it('generates the requested number of letter_gap tasks with 6 unique letter options', () => {
    const tasks = generateLetterGapLesson(5, 42);

    expect(tasks).toHaveLength(5);
    for (const task of tasks) {
      expect(task.type).toBe('letter_gap');
      expect(task.level).toBe('legendary');
      expect(task.options).toHaveLength(6);
      expect(new Set(task.options).size).toBe(6);

      const gapIndex = task.stem.indexOf('_');
      expect(gapIndex).toBeGreaterThanOrEqual(0);
      const expectedLetter = task.options[task.correctOptionIndex];
      expect(
        task.stem.slice(0, gapIndex) +
          expectedLetter +
          task.stem.slice(gapIndex + 1),
      ).toBe(task.word);
    }
  });

  it('evaluates letter_gap answers and scales the legendary reward with correct count up to 150', () => {
    const tasks = generateLetterGapLesson(5, 7);
    const result = evaluateLetterGapLesson(tasks, {
      [tasks[0]!.id]: tasks[0]!.correctOptionIndex,
      [tasks[1]!.id]: tasks[1]!.correctOptionIndex,
      [tasks[2]!.id]: tasks[2]!.correctOptionIndex,
      [tasks[3]!.id]: (tasks[3]!.correctOptionIndex + 1) % 6,
      [tasks[4]!.id]: (tasks[4]!.correctOptionIndex + 1) % 6,
    });

    expect(result).toEqual({ correct: 3, total: 5, accuracy: 3 / 5 });
    expect(calculateLegendaryCardReward({ correct: 5, total: 5 })).toBe(150);
    expect(calculateLegendaryCardReward({ correct: 4, total: 5 })).toBe(120);
    expect(calculateLegendaryCardReward({ correct: 3, total: 5 })).toBe(90);
    expect(calculateLegendaryCardReward({ correct: 1, total: 5 })).toBe(30);
    expect(calculateLegendaryCardReward({ correct: 0, total: 5 })).toBe(0);
  });
});
