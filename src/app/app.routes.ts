import { Routes } from '@angular/router';
import {
  angularChangeDetection,
  angularDiLifecycle,
  angularSignals,
  eventLoop,
  objectReferences,
  rxjsMapping,
  rxjsSubjects,
  typescriptFundamentals,
} from './topics';

export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./home').then((m) => m.Home) },
  {
    path: 'learn/' + eventLoop.id,
    data: { topicId: eventLoop.id },
    loadComponent: () => import('./shared/topic').then((m) => m.Topic),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'lab' },
      {
        path: 'lab',
        title: 'Event Loop Lab | SN8W Dev Academy',
        loadComponent: () => import('./event-loop/lab').then((m) => m.Lab),
      },
      {
        path: 'docs',
        title: 'Event Loop Documentation | SN8W Dev Academy',
        loadComponent: () => import('./event-loop/documentation').then((m) => m.Documentation),
      },
    ],
  },
  {
    path: 'learn/' + objectReferences.id,
    data: { topicId: objectReferences.id },
    loadComponent: () => import('./shared/topic').then((m) => m.Topic),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'lab' },
      {
        path: 'lab',
        title: 'Object References Lab | SN8W Dev Academy',
        loadComponent: () => import('./object-references/lab').then((m) => m.Lab),
      },
      {
        path: 'docs',
        title: 'Object References Documentation | SN8W Dev Academy',
        loadComponent: () =>
          import('./object-references/documentation').then((m) => m.Documentation),
      },
    ],
  },
  {
    path: 'learn/' + rxjsSubjects.id,
    data: { topicId: rxjsSubjects.id },
    loadComponent: () => import('./shared/topic').then((m) => m.Topic),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'lab' },
      {
        path: 'lab',
        title: 'RxJS Subjects Lab | SN8W Dev Academy',
        loadComponent: () => import('./rxjs-subjects/lab').then((m) => m.Lab),
      },
      {
        path: 'docs',
        title: 'RxJS Subjects Documentation | SN8W Dev Academy',
        loadComponent: () => import('./rxjs-subjects/documentation').then((m) => m.Documentation),
      },
    ],
  },
  {
    path: 'learn/' + rxjsMapping.id,
    data: { topicId: rxjsMapping.id },
    loadComponent: () => import('./shared/topic').then((m) => m.Topic),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'lab' },
      {
        path: 'lab',
        title: 'RxJS HTTP Request Lab | SN8W Dev Academy',
        loadComponent: () => import('./rxjs-mapping/lab').then((m) => m.Lab),
      },
      {
        path: 'docs',
        title: 'RxJS Mapping Documentation | SN8W Dev Academy',
        loadComponent: () => import('./rxjs-mapping/documentation').then((m) => m.Documentation),
      },
    ],
  },
  {
    path: 'learn/' + angularSignals.id,
    data: { topicId: angularSignals.id },
    loadComponent: () => import('./shared/topic').then((m) => m.Topic),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'lab' },
      {
        path: 'lab',
        title: 'Angular Signals Lab | SN8W Dev Academy',
        loadComponent: () => import('./angular-signals/lab').then((m) => m.Lab),
      },
      {
        path: 'docs',
        title: 'Angular Signals Documentation | SN8W Dev Academy',
        loadComponent: () => import('./angular-signals/documentation').then((m) => m.Documentation),
      },
    ],
  },
  {
    path: 'learn/' + angularChangeDetection.id,
    data: { topicId: angularChangeDetection.id },
    loadComponent: () => import('./shared/topic').then((m) => m.Topic),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'lab' },
      {
        path: 'lab',
        title: 'Angular Change Detection Lab | SN8W Dev Academy',
        loadComponent: () => import('./angular-change-detection/lab').then((m) => m.Lab),
      },
      {
        path: 'docs',
        title: 'Angular Change Detection Documentation | SN8W Dev Academy',
        loadComponent: () =>
          import('./angular-change-detection/documentation').then((m) => m.Documentation),
      },
    ],
  },
  {
    path: 'learn/' + typescriptFundamentals.id,
    data: { topicId: typescriptFundamentals.id },
    loadComponent: () => import('./shared/topic').then((m) => m.Topic),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'lab' },
      {
        path: 'lab',
        title: 'TypeScript Fundamentals Lab | SN8W Dev Academy',
        loadComponent: () => import('./typescript-fundamentals/lab').then((m) => m.Lab),
      },
      {
        path: 'docs',
        title: 'TypeScript Fundamentals Documentation | SN8W Dev Academy',
        loadComponent: () =>
          import('./typescript-fundamentals/documentation').then((m) => m.Documentation),
      },
    ],
  },
  {
    path: 'learn/' + angularDiLifecycle.id,
    data: { topicId: angularDiLifecycle.id },
    loadComponent: () => import('./shared/topic').then((m) => m.Topic),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'lab' },
      {
        path: 'lab',
        title: 'Angular DI and Lifecycle Lab | SN8W Dev Academy',
        loadComponent: () => import('./angular-di-lifecycle/lab').then((m) => m.Lab),
      },
      {
        path: 'docs',
        title: 'Angular DI and Lifecycle Documentation | SN8W Dev Academy',
        loadComponent: () =>
          import('./angular-di-lifecycle/documentation').then((m) => m.Documentation),
      },
    ],
  },
  {
    path: 'assessment',
    title: 'Mock Assessment | SN8W Dev Academy',
    loadComponent: () => import('./assessment/exam').then((m) => m.Exam),
  },
  {
    path: 'reference/coding-game-checklist',
    title: 'Coding-game checklist | SN8W Dev Academy',
    loadComponent: () => import('./assessment-reference/checklist').then((m) => m.Checklist),
  },
  {
    path: 'reference/angular-migration',
    title: 'Angular 15 to 22 | SN8W Dev Academy',
    loadComponent: () => import('./assessment-reference/angular').then((m) => m.AngularMigration),
  },
  {
    path: 'reference/typescript-generics',
    title: 'TypeScript Generics | SN8W Dev Academy',
    loadComponent: () => import('./assessment-reference/generics').then((m) => m.Generics),
  },
  { path: '**', redirectTo: '' },
];
