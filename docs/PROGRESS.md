# Progress

## Completed

- Angular workspace, dashboard, topic search, responsive navigation, themes and local completion tracking.
- Event Loop lab with two scenarios, configurable timer delay, playback speed, reversible steps, timeline, and verification against native browser APIs.
- Event Loop documentation and three practice questions with immediate corrections.
- Object References and Immutability lab, documentation, and four practice questions. The lab traces assignment, spread, structured cloning, and immutable updates using real JavaScript operations.

- RxJS Observables and Subjects lab, documentation, six practice questions and coding-game drills.
- Assessment references for Angular 15 → 22, Zone.js to zoneless migration, signal and Observable rendering, and TypeScript generics.

- RxJS higher-order mapping lab with virtual HTTP requests, four live operator traces, six questions, and coding-game drills.

- Angular Signals lab with writable state, lazy computed evaluation, live effects and cleanup, dynamic dependencies, equality examples, six questions, and coding-game drills.
- Full-text documentation search indexes study pages and links to matching sections.

- Angular Change Detection lab comparing live Eager and OnPush views, input identity, local events, and asynchronous notifications via signals, AsyncPipe, and markForCheck. Includes indexed documentation, six questions, and coding-game drills.

- TypeScript Fundamentals lab with ten compiler-verified examples, six questions, searchable documentation, and coding-game drills.

- Angular Dependency Injection and Lifecycle lab with root and local providers, typed tokens, and live hook tracing. Includes searchable documentation and practice.
- Mock assessment with 39 original questions, an absolute timer, local resume, topic scores, corrections, and revision links.

- Searchable coding-game checklist linked from the assessment and sidebar.

## Limits and next priorities

- The simulation illustrates one script and one timer task source. Real browser scheduling can include multiple task queues and extra checkpoints.
- The dashboard records completion and practice mastery. The mock assessment stores the latest attempt on the current browser. A multi-attempt history is future work.

## Verification

The production build, ESLint, Prettier, 34 Vitest tests and 18 Chromium Playwright tests pass. The browser suite checks both log orders, all four object reference scenarios, native RxJS replay, termination, and virtual HTTP request behavior, Signals evaluation and effect cleanup, actual Eager and OnPush refreshes, TypeScript compiler examples and prediction flow, real DI and lifecycle events, timed assessment resume and expiry, scoring and corrections, documentation search and heading focus, assessment navigation, keyboard stepping, practice feedback, progress persistence, and mobile layout and axe results in both themes.
