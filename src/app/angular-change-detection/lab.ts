import { afterEveryRender, Component, DestroyRef, inject, signal, viewChild } from '@angular/core';
import { Progress } from '../progress';
import { Practice } from '../shared/practice';
import { angularChangeDetection } from '../topics';
import { CheckResult, CheckTrace } from './check-trace';
import { EagerProbe, OnPushProbe } from './probe';
import { questions } from './questions';

type Notification = 'signal' | 'async' | 'mark';

const externalActions = {
  signal: { label: 'Update OnPush signal', reason: 'The OnPush template read the updated signal.' },
  async: {
    label: 'Emit to OnPush AsyncPipe',
    reason: 'AsyncPipe marked its view when the Observable emitted.',
  },
  mark: {
    label: 'Write and mark OnPush',
    reason: 'markForCheck() marked the view after the plain field changed.',
  },
};

@Component({
  imports: [EagerProbe, OnPushProbe, Practice],
  providers: [CheckTrace],
  templateUrl: './lab.html',
  styleUrl: './lab.scss',
})
export class Lab {
  protected readonly externalActions = externalActions;
  protected readonly profile = signal({ visits: 0 });
  protected readonly journal = signal<(CheckResult & { id: number })[]>([]);
  protected readonly questions = questions;
  private readonly trace = inject(CheckTrace);
  private readonly progress = inject(Progress);
  private readonly eager = viewChild.required(EagerProbe);
  private readonly onPush = viewChild.required(OnPushProbe);
  private nextId = 0;
  private pendingTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    afterEveryRender({
      read: () => {
        const result = this.trace.take();
        if (!result) return;
        const id = ++this.nextId;
        this.journal.update((journal) => [{ ...result, id }, ...journal].slice(0, 8));
        if (id >= 3) this.progress.record(angularChangeDetection.id, 'lab');
      },
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.pendingTimer));
  }

  protected parentEvent(): void {
    this.trace.start(
      'Parent event',
      'A bound event in the parent schedules a check. A clean OnPush child remains eligible only if it receives a notification.',
    );
  }

  protected updateInput(replace: boolean): void {
    if (replace) {
      this.trace.start(
        'Replace the input object',
        'Both input bindings receive a new object reference.',
      );
      this.profile.update((previous) => ({ visits: previous.visits + 1 }));
    } else {
      this.trace.start(
        'Mutate the shared input',
        'The parent event schedules a check, but the two input bindings still hold the same object reference.',
      );
      this.profile().visits++;
    }
  }

  protected external(action: Notification): void {
    if (this.pendingTimer !== undefined) return;
    const { label, reason } = externalActions[action];
    // The notification occurs in a later callback, after the initiating click.
    this.pendingTimer = setTimeout(() => {
      this.pendingTimer = undefined;
      this.trace.start(label, reason);
      const view = this.onPush();
      switch (action) {
        case 'signal':
          view.incrementSignal();
          break;
        case 'async':
          view.emitValue();
          break;
        case 'mark':
          view.markPlainField();
          break;
      }
    }, 80);
  }

  protected reset(): void {
    clearTimeout(this.pendingTimer);
    this.pendingTimer = undefined;
    this.trace.take();
    this.profile.set({ visits: 0 });
    this.eager().reset();
    this.onPush().reset();
    this.journal.set([]);
    this.nextId = 0;
  }

  protected mastered(): void {
    this.progress.record(angularChangeDetection.id, 'practice');
  }
}
