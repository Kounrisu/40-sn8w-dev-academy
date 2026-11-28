import { Routes } from '@angular/router';
import { eventLoop, objectReferences } from './topics';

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
  { path: '**', redirectTo: '' },
];
