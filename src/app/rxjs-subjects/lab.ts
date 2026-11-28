import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { defer, of, Subscription, timer } from 'rxjs';
import { Progress } from '../progress';
import { Practice } from '../shared/practice';
import { rxjsSubjects } from '../topics';
import { questions } from './questions';
import { Action, actionLabel, observers, scenarios, traceSubjects } from './trace';

@Component({ imports: [Practice], templateUrl: './lab.html', styleUrl: './lab.scss' })
export class Lab {
  protected readonly scenarioIndex = signal(0);
  protected readonly actions = signal<readonly Action[]>(scenarios[0].actions);
  protected readonly position = signal(0);
  protected readonly playing = signal(false);
  protected readonly value = signal(1);
  protected readonly validValue = computed(() => Number.isFinite(this.value()));
  protected readonly seed = signal(0);
  protected readonly buffer = signal(2);
  protected readonly observer = signal<(typeof observers)[number]>('A');
  protected readonly observers = observers;
  protected readonly scenarios = scenarios;
  protected readonly questions = questions;
  protected readonly actionLabel = actionLabel;
  protected readonly cold = signal<string[]>([]);
  protected readonly applied = computed(() => this.actions().slice(0, this.position()));
  protected readonly comparison = computed(() =>
    traceSubjects(this.applied(), this.seed(), this.buffer()),
  );
  protected readonly ended = computed(() =>
    this.applied().some(({ type }) => type === 'complete' || type === 'error'),
  );
  protected readonly observerState = computed(
    () => this.comparison()[0].rows.find(({ id }) => id === this.observer())!.state,
  );
  private readonly progress = inject(Progress);
  private playback?: Subscription;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.playback?.unsubscribe());
  }

  protected scenario(index: number): void {
    this.seek(0);
    this.scenarioIndex.set(index);
    this.actions.set(scenarios[index]?.actions ?? []);
  }

  protected selectObserver(id: string): void {
    const observer = observers.find((choice) => choice === id);
    if (observer) this.observer.set(observer);
  }

  protected record(action: Action): void {
    const history = [...this.applied(), action];
    this.actions.set(history);
    this.seek(history.length);
  }

  protected seek(position: number): void {
    this.pause();
    this.advance(position);
  }

  protected play(): void {
    if (this.position() >= this.actions().length) return;
    this.pause();
    this.playing.set(true);
    this.playback = timer(900, 900).subscribe(() => this.advance(this.position() + 1));
  }

  protected pause(): void {
    this.playback?.unsubscribe();
    this.playing.set(false);
  }

  protected compareCold(): void {
    let runs = 0;
    const source = defer(() => of(++runs));
    const output: string[] = [];
    source.subscribe((run) => output.push(`Subscriber A received run ${run}`));
    source.subscribe((run) => output.push(`Subscriber B received run ${run}`));
    this.cold.set(output);
  }

  protected mastered(): void {
    this.progress.record(rxjsSubjects.id, 'practice');
  }

  private advance(position: number): void {
    this.position.set(Math.max(0, Math.min(position, this.actions().length)));
    if (this.ended() && this.applied().some(({ type }) => type === 'subscribe')) {
      this.progress.record(rxjsSubjects.id, 'lab');
    }
    if (this.position() === this.actions().length) this.pause();
  }
}
