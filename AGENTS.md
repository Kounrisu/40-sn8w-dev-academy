# SN8W Dev Academy

Use the committed npm lockfile and the npm scripts documented in README.md. The app uses Angular 22 standalone components, strict TypeScript templates, signals for view state, RxJS for timed playback, SCSS, and lazy route components. Keep browser-only progress behind the Progress service. Keep topic metadata in src/app/topics.ts.

Keep the lab model deterministic and independent of Angular. Verify its expected console output against fixed examples running with real browser APIs. Each completed topic has a Lab route, a Documentation route, and original practice questions with corrections. Keep keyboard controls, visible focus, textual state, and responsive layouts intact.

Run npm run docs:index after editing study pages, and register new documentation pages in scripts/index-documentation.mjs. Run npm run docs:check to verify the committed search index.

After editing scripts/typescript-lab-cases.mjs or upgrading TypeScript, run npm run typescript:examples to regenerate the lab results. Run npm run typescript:check to verify that the compiler reproduces the committed output.

Before committing a completed module, run the production build, ESLint, Prettier, Vitest, and Playwright. Update docs/PROGRESS.md with verified results and any limitations. Do not commit personal assessment information or credentials.
