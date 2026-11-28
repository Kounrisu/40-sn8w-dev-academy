import {
  angularChangeDetection,
  angularDiLifecycle,
  angularSignals,
  eventLoop,
  objectReferences,
  rxjsMapping,
  rxjsSubjects,
  typescriptFundamentals,
} from '../topics';

type Topic = typeof eventLoop;
type Entry = [
  prompt: string,
  choices: string[],
  answer: number | number[],
  explanation: string,
  code?: string,
];
export interface ExamQuestion {
  id: string;
  topic: Topic;
  prompt: string;
  choices: readonly string[];
  answers: readonly number[];
  explanation: string;
  code?: string;
}
function section(topic: Topic, entries: Entry[]): ExamQuestion[] {
  return entries.map(([prompt, choices, answer, explanation, code], index) => ({
    id: topic.id + '/' + (index + 1),
    topic,
    prompt,
    choices: choices,
    answers: typeof answer === 'number' ? [answer] : answer,
    explanation,
    code,
  }));
}

export const bank = [
  ...section(eventLoop, [
    [
      'What is logged?',
      ['1, 2, 3', '1, 3, 2', '3, 1, 2'],
      1,
      'The Promise handler waits for the current synchronous task.',
      'console.log(1); Promise.resolve().then(() => console.log(2)); console.log(3);',
    ],
    [
      'Which work can run at a microtask checkpoint? Select all that apply.',
      ['Promise reaction', 'A setTimeout callback', 'queueMicrotask callback'],
      [0, 2],
      'The timer callback is a task. Promise reactions and queueMicrotask callbacks enter the microtask queue.',
    ],
    [
      'What is logged first?',
      ['done', 'end', 'start'],
      2,
      'Calling the async function first executes its body up to await.',
      "async function run() { console.log('start'); await 0; console.log('done'); } run(); console.log('end');",
    ],
    [
      'A running microtask queues another microtask. When can the new one run?',
      [
        'In the same checkpoint, after older queued microtasks',
        'Always after the next timer',
        'Before the current microtask returns',
      ],
      0,
      'The checkpoint drains queued microtasks until empty.',
    ],
  ]),
  ...section(objectReferences, [
    [
      'What is the original value after this change?',
      ['1', '2', 'undefined'],
      1,
      'Array spread copies references to object elements.',
      'const a = [{ n: 1 }]; const b = [...a]; b[0].n = 2; console.log(a[0].n);',
    ],
    [
      'True or false: Object.freeze recursively freezes nested plain objects.',
      ['True', 'False'],
      1,
      'Object.freeze applies to the supplied object. Nested objects need their own treatment.',
    ],
    [
      'Which identities should change when updating one nested field immutably?',
      [
        'The changed object and its ancestors',
        'Only the outer object',
        'Every object in the graph',
      ],
      0,
      'Copy the changed path; unchanged branches can remain shared.',
    ],
    [
      'Which values are supported by structuredClone? Select all that apply.',
      ['Map', 'Function', 'Date'],
      [0, 2],
      'The algorithm supports Map and Date. A function causes a DataCloneError.',
    ],
  ]),
  ...section(rxjsSubjects, [
    [
      'Which subject fits a telemetry event that late listeners should never replay?',
      ['ReplaySubject(1)', 'Subject', 'BehaviorSubject'],
      1,
      'A plain Subject forwards live notifications without a history buffer.',
    ],
    [
      'What does B receive immediately?',
      ['0', '2', 'Nothing'],
      1,
      'An active BehaviorSubject emits its current value to a subscriber.',
      'const s = new BehaviorSubject(0); s.next(2); s.subscribe(B);',
    ],
    [
      'What does the late observer receive?',
      ['1, 3, then complete', '3, then complete', 'Complete only'],
      1,
      'An AsyncSubject retains and emits only the last value on successful completion.',
      'const s = new AsyncSubject(); s.next(1); s.next(3); s.complete(); s.subscribe(observer);',
    ],
    [
      'Two observers subscribe independently to defer(factory). How often does factory run?',
      ['Once total', 'Once per subscription', 'Only after an error'],
      1,
      'defer calls its factory for each subscriber.',
    ],
    [
      'Which callbacks count as terminal notifications? Select all that apply.',
      ['next', 'error', 'complete'],
      [1, 2],
      'error and complete terminate the stream. Unsubscription is disposal, not a complete notification to the observer.',
    ],
  ]),
  ...section(rxjsMapping, [
    [
      'A route ID changes twice before the first GET returns. Which operator should replace obsolete requests?',
      ['mergeMap', 'concatMap', 'switchMap'],
      2,
      'switchMap unsubscribes from the previous inner when the next ID arrives.',
    ],
    [
      'Which operator serializes every order update in trigger order?',
      ['concatMap', 'exhaustMap', 'switchMap'],
      0,
      'concatMap starts the next inner only when the previous one completes.',
    ],
    [
      'A second login click arrives while an exhaustMap request runs. What happens to the second click?',
      ['It is queued', 'It is ignored', 'It cancels the first request'],
      1,
      'exhaustMap ignores triggers while its inner is active.',
    ],
    [
      'What is the response order with mergeMap and two available slots?',
      ['A then B', 'B then A', 'B only'],
      1,
      'B finishes at time 60, before A at time 100.',
      'A starts at 0, takes 100 ms. B starts at 20, takes 40 ms.',
    ],
    [
      'Complete the pipeline to keep future terms alive after one request fails.',
      [
        'Catch on the inner search request',
        'Catch after the entire pipeline and return EMPTY',
        'Subscribe inside subscribe',
      ],
      0,
      'Recovering inside maintains the outer subscription and leaves future terms available.',
    ],
  ]),
  ...section(angularSignals, [
    [
      'What happens when this code runs without any consumer?',
      ['derive runs once', 'derive runs twice', 'derive does not run'],
      2,
      'A computed is lazy and has not been read.',
      'const count = signal(0); const total = computed(() => derive(count())); count.set(2);',
    ],
    [
      'Which signal changes can invalidate result after the current branch has been evaluated? Select all that apply.',
      ['enabled', 'price', 'debug'],
      [0, 1],
      'The executed derivation reads enabled and price. untracked does not establish a dependency.',
      'const result = computed(() => enabled() ? price() + untracked(debug) : 0); // enabled() is true',
    ],
    [
      'Which call applies a change based on the previous signal value?',
      ['set(n => n + 1)', 'update(n => n + 1)', 'asReadonly(n => n + 1)'],
      1,
      'update receives the previous value.',
    ],
    [
      'When does an effect’s registered cleanup run?',
      [
        'Before its next run or on destruction',
        'Only once at bootstrap',
        'Only when an Observable completes',
      ],
      0,
      'Cleanup releases resources associated with the previous effect execution.',
    ],
    [
      'Which action can notify a consumer of a signal holding an object?',
      [
        'Mutating and setting the same object',
        'Returning a fresh object from update',
        'Calling asReadonly',
      ],
      1,
      'Default equality compares the object identity.',
    ],
  ]),
  ...section(angularChangeDetection, [
    [
      'A parent refresh supplies the same object to a clean OnPush child. Which change alone can make that input binding notify the child?',
      ['A new object reference', 'An in-place nested write', 'Reading the same object again'],
      0,
      'A replacement changes the input binding identity.',
    ],
    [
      'Why can a stable Observable input update an OnPush view with AsyncPipe?',
      [
        'The pipe marks the view on an emission',
        'The pipe forces Eager everywhere',
        'The Observable reference must change',
      ],
      0,
      'The pipe handles emissions separately from input reference changes.',
    ],
    [
      'Which calls can notify zoneless Angular? Select all that apply.',
      [
        'markForCheck()',
        'Updating a signal read by the template',
        'A plain field write in an external callback',
      ],
      [0, 1],
      'A template-read signal and markForCheck are scheduling notifications.',
    ],
    [
      'True or false: a template check always writes to the DOM.',
      ['True', 'False'],
      1,
      'Angular compares binding values and updates the DOM when needed.',
    ],
    [
      'What does detectChanges() do in contrast to markForCheck()?',
      [
        'Performs an immediate local check',
        'Only marks the view for a later check',
        'Changes the configured strategy',
      ],
      0,
      'detectChanges runs a local check now; markForCheck requests an Angular-managed refresh.',
    ],
  ]),
  ...section(typescriptFundamentals, [
    [
      'What is the type of the indexed result?',
      ['number', 'string', 'number | string'],
      1,
      'The literal parameter selects the name property.',
      "type User = { id: number; name: string }; type Result = User['name'];",
    ],
    [
      'Which guard preserves zero?',
      ['if (value)', 'if (value !== undefined)', 'if (Boolean(value))'],
      1,
      'Zero is falsy. Exclude undefined directly.',
    ],
    [
      'Complete the expression for an optional name-only patch.',
      ['Partial<Pick<User, "name">>', 'Pick<Required<User>, "name">', 'Omit<User, "name">'],
      0,
      'Pick retains name, then Partial makes it optional.',
    ],
    [
      'What remains after handling all variants of a discriminated union?',
      ['any', 'unknown', 'never'],
      2,
      'An exhaustive branch has no possible values remaining.',
    ],
    [
      'True or false: an interface validates an HTTP response at runtime.',
      ['True', 'False'],
      1,
      'Interfaces are erased. Validate unknown data at the boundary.',
    ],
  ]),
  ...section(angularDiLifecycle, [
    [
      'Two InjectionTokens share the same description. Are they interchangeable?',
      ['Yes', 'No'],
      1,
      'Angular uses the identity of the token object. The description is diagnostic text.',
    ],
    [
      'Which provider form should expose an existing service under another token?',
      ['useValue', 'useClass', 'useExisting'],
      2,
      'useExisting aliases another provider.',
    ],
    [
      'Which lifecycle event can see the initial bound input before ngOnInit?',
      ['constructor', 'ngOnChanges', 'ngOnDestroy'],
      1,
      'Angular assigns input bindings after construction and calls the initial ngOnChanges before ngOnInit.',
    ],
    [
      'Which APIs can scope teardown to the component? Select all that apply.',
      ['DestroyRef.onDestroy', 'takeUntilDestroyed', 'ngAfterViewInit alone'],
      [0, 1],
      'DestroyRef and takeUntilDestroyed tie cleanup to the owning lifetime.',
    ],
    [
      'How does an optional missing dependency resolve?',
      ['null', 'undefined', 'A factory is generated'],
      0,
      'Optional injection gives null on a lookup miss.',
    ],
    [
      'What changes when a component provides its own instance of a root-registered service?',
      [
        'Every component now uses it',
        'That injector’s descendants can resolve a separate instance',
        'Angular throws on duplicate tokens',
      ],
      1,
      'A nearer injector can override the root registration for its branch.',
    ],
  ]),
];
