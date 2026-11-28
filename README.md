# SN8W Dev Academy

SN8W Dev Academy pairs interactive software engineering labs with technical documentation and practice questions. The catalogue covers the JavaScript event loop, object references and immutability, RxJS Observables and Subjects, RxJS higher-order mapping, Angular Signals, Angular Change Detection and OnPush, TypeScript fundamentals, and Angular dependency injection and lifecycle.

## Run locally

Use a [supported Node.js version for Angular 22](https://angular.dev/reference/versions), such as Node 24.15 or later in the 24.x series.

```sh
npm ci
npm start
```

Open [the dashboard](http://localhost:4200), [the Event Loop lab](http://localhost:4200/learn/javascript/event-loop/lab), or [the documentation](http://localhost:4200/learn/javascript/event-loop/docs). The Event Loop lab includes a simulation and a separate browser run of each fixed example. The [Object References lab](http://localhost:4200/learn/javascript/object-references/lab) derives an object graph from native JavaScript operations, with a companion [documentation page](http://localhost:4200/learn/javascript/object-references/docs). Progress and theme preferences are stored on the current browser and origin.

For a fresh checkout on another computer:

```sh
git clone https://github.com/Kounrisu/40-sn8w-dev-academy.git
cd 40-sn8w-dev-academy
npm ci
npm start
```

If the repository is already cloned, run `git pull --ff-only origin main` from that checkout before starting the app.

## Mock assessment

Open the [timed mock assessment](http://localhost:4200/assessment) for 39 original questions across the eight study topics. Choose 12, 24, or 39 questions and a 40, 60, or 80-minute limit. The app saves the current attempt in this browser, scores it after submission or expiry, and links missed topics to revision material.

## Assessment resources

Use the sidebar search to find labs and jump to matching documentation sections across the academy.

- [RxJS HTTP Request Lab](http://localhost:4200/learn/rxjs/higher-order-mapping/lab) and [operator decision guide and drills](http://localhost:4200/learn/rxjs/higher-order-mapping/docs)
- [RxJS Subjects lab](http://localhost:4200/learn/rxjs/subjects/lab) and [RxJS documentation and coding-game drills](http://localhost:4200/learn/rxjs/subjects/docs)
- [Angular Signals lab](http://localhost:4200/learn/angular/signals/lab) and [Signals documentation and drills](http://localhost:4200/learn/angular/signals/docs)
- [Angular Change Detection lab](http://localhost:4200/learn/angular/change-detection/lab) and [OnPush documentation and drills](http://localhost:4200/learn/angular/change-detection/docs)
- [Angular DI and Lifecycle lab](http://localhost:4200/learn/angular/dependency-injection-lifecycle/lab) and [documentation and coding-game drills](http://localhost:4200/learn/angular/dependency-injection-lifecycle/docs)
- [Angular 15 → 22 migration reference](http://localhost:4200/reference/angular-migration)
- [TypeScript Fundamentals lab](http://localhost:4200/learn/typescript/fundamentals/lab) and [TypeScript documentation and coding-game drills](http://localhost:4200/learn/typescript/fundamentals/docs)
- [TypeScript generics reference](http://localhost:4200/reference/typescript-generics)

## Verify changes

```sh
npm run build
npm run lint
npm run format:check
npm run docs:check
npm run typescript:check
npm test -- --watch=false
npx playwright install chromium
npm run e2e
```

See [project progress](docs/PROGRESS.md) and the [roadmap](docs/ROADMAP.md).

## GitHub Pages

The [published academy](https://kounrisu.github.io/40-sn8w-dev-academy/) includes a [direct mock assessment link](https://kounrisu.github.io/40-sn8w-dev-academy/assessment/). GitHub Pages serves the prebuilt files on the `gh-pages` branch.

Run `npm run build:pages` from the source branch to build the site for the repository URL. Publish the contents of `dist/sn8w-dev-academy/browser/` to the root of `gh-pages`. The build adds entry files for direct visits to labs, documentation, references, and the assessment.
