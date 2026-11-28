import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./home').then((m) => m.Home) },
  {
    path: 'learn/javascript/event-loop',
    loadComponent: () => import('./event-loop/topic').then((m) => m.Topic),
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
  { path: '**', redirectTo: '' },
];
