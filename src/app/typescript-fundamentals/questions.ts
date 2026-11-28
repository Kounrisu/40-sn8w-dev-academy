import { Question } from '../shared/practice';

export const questions: readonly Question[] = [
  {
    id: 'ts-generic-key',
    difficulty: 'Foundation',
    prompt: 'What does K extends keyof T enforce?',
    choices: ['K is a valid key of T', 'K has the same value type as T', 'K is always a string'],
    answer: 0,
    explanation:
      'keyof T gives the valid key union. Keys can include strings, numbers, or symbols depending on T.',
  },
  {
    id: 'ts-select-property',
    difficulty: 'Intermediate',
    prompt: 'If T has id: number and name: string and K is inferred as "id", what is T[K]?',
    choices: ['string | number', 'number', '"id"'],
    answer: 1,
    explanation:
      'Indexed access returns the type of the selected property. The literal key "id" selects number.',
  },
  {
    id: 'ts-truthy-zero',
    difficulty: 'Intermediate',
    prompt: 'A value has type number | undefined. Which check handles 0 as a valid number?',
    choices: ['if (value)', 'if (!!value)', 'if (value !== undefined)'],
    answer: 2,
    explanation:
      'Zero is falsy. Checking specifically for undefined preserves zero and other valid numbers.',
  },
  {
    id: 'ts-never',
    difficulty: 'Advanced',
    prompt: 'Why pass a discriminated union value to assertNever in the final branch?',
    choices: [
      'To make TypeScript ignore missing cases',
      'To surface a type error when an unhandled variant reaches that branch',
      'To turn a union into a runtime enum',
    ],
    answer: 1,
    explanation:
      'If an unhandled variant remains, it cannot be assigned to never. The compiler tells you to handle it.',
  },
  {
    id: 'ts-patch',
    difficulty: 'Intermediate',
    prompt:
      'Which type permits updating name or email while excluding id from the intended patch fields?',
    choices: [
      'Partial<User>',
      'Pick<User, "name" | "email">',
      'Partial<Pick<User, "name" | "email">>',
    ],
    answer: 2,
    explanation:
      'Pick selects the editable keys. Partial makes each optional. Validate untrusted payloads separately at runtime.',
  },
  {
    id: 'ts-async-payload',
    difficulty: 'Advanced',
    prompt: 'load returns Promise<User>. Which type describes its resolved value?',
    choices: [
      'ReturnType<typeof load>',
      'Awaited<ReturnType<typeof load>>',
      'Parameters<typeof load>',
    ],
    answer: 1,
    explanation:
      'ReturnType describes the Promise itself. Awaited unwraps the Promise to its resolved payload.',
  },
];
