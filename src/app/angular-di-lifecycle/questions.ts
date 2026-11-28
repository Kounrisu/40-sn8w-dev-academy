import { Question } from '../shared/practice';

export const questions: readonly Question[] = [
  {
    id: 'di-token',
    difficulty: 'Foundation',
    prompt: 'What should identify a provider for a TypeScript interface?',
    choices: [
      'The interface name at runtime',
      'An InjectionToken typed with the interface',
      'Any token with identical description text',
    ],
    answer: 1,
    explanation: 'Interfaces are erased. Angular resolves the token object by identity.',
  },
  {
    id: 'di-existing',
    difficulty: 'Intermediate',
    prompt: 'Which provider aliases an existing instance?',
    choices: ['useClass', 'useFactory without dependencies', 'useExisting'],
    answer: 2,
    explanation: 'useExisting resolves the referenced token. useClass can create another instance.',
  },
  {
    id: 'di-local',
    difficulty: 'Intermediate',
    prompt: 'What normally happens when a component provides a token also registered at root?',
    choices: [
      'The local subtree resolves the closer provider',
      'The root provider is replaced globally',
      'Angular merges both values automatically',
    ],
    answer: 0,
    explanation: 'A nearer eligible provider shadows the root value within that subtree.',
  },
  {
    id: 'di-optional',
    difficulty: 'Foundation',
    prompt: 'What does inject(token, { optional: true }) return when no eligible provider exists?',
    choices: ['undefined', 'null', 'A new service instance'],
    answer: 1,
    explanation: 'Optional resolution returns null on a miss. Handle that case explicitly.',
  },
  {
    id: 'hook-order',
    difficulty: 'Intermediate',
    prompt: 'When a bound input is initialized, which method runs first?',
    choices: ['ngOnInit', 'ngAfterViewInit', 'ngOnChanges'],
    answer: 2,
    explanation:
      'The first ngOnChanges runs before ngOnInit. The constructor ran before Angular assigned bound inputs.',
  },
  {
    id: 'hook-cleanup',
    difficulty: 'Advanced',
    prompt: 'Where can you register cleanup tied to the component’s lifetime?',
    choices: ['DestroyRef.onDestroy()', 'ngAfterViewChecked alone', 'A module-level variable'],
    answer: 0,
    explanation:
      'DestroyRef registers teardown against the owning lifecycle. ngOnDestroy is the hook alternative.',
  },
];
