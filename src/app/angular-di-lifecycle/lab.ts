import { Component, inject, signal } from '@angular/core';
import { Practice } from '../shared/practice';
import { Progress } from '../progress';
import { angularDiLifecycle } from '../topics';
import { questions } from './questions';
import { HookLog, LocalScope, ScopePanel } from './scope';

@Component({
  imports: [Practice, LocalScope, ScopePanel],
  providers: [HookLog],
  templateUrl: './lab.html',
  styles: `
    .scopes {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
      gap: 0.8rem;
      margin-block: 0.8rem;
    }
    .log {
      overflow-wrap: anywhere;
    }
    .log li {
      margin-bottom: 0.25rem;
    }
  `,
})
export class Lab {
  protected readonly mounted = signal(false);
  protected readonly value = signal(0);
  protected readonly log = inject(HookLog);
  protected readonly questions = questions;
  private readonly progress = inject(Progress);

  protected toggle(): void {
    this.mounted.update((mounted) => !mounted);
    if (!this.mounted()) this.progress.record(angularDiLifecycle.id, 'lab');
  }

  protected changeInput(): void {
    this.value.update((value) => value + 1);
  }

  protected mastered(): void {
    this.progress.record(angularDiLifecycle.id, 'practice');
  }
}
