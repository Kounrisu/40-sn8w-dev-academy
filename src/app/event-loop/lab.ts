import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { Subscription, timer } from 'rxjs';
import { Progress } from '../progress';
import { eventLoop } from '../topics';
import { runBrowserExample } from './examples';
import { Practice } from '../shared/practice';
import { questions } from './questions';
import { eventLoopTrace, Scenario } from './trace';

@Component({
  imports: [Practice],
  templateUrl: './lab.html',
})
export class Lab {
  protected readonly scenario = signal<Scenario>('queues');
  protected readonly delay = signal(0);
  protected readonly speed = signal(1);
  protected readonly position = signal(0);
  protected readonly playing = signal(false);
  protected readonly browserOutput = signal<string[] | null>(null);
  protected readonly browserRunning = signal(false);
  protected readonly trace = computed(() => eventLoopTrace(this.scenario(), this.delay()));
  protected readonly code = computed(() =>
    this.trace().code.map((line) =>
      line.split(/("[^"]*"|\b(?:async|function|await)\b|\b\d+\b)/).map((text, index) => ({
        text,
        highlighted: index % 2 === 1,
      })),
    ),
  );

  protected readonly step = computed(() => this.trace().steps[this.position()]);
  protected readonly lastIndex = computed(() => this.trace().steps.length - 1);
  protected readonly questions = questions;
  protected readonly panels = computed(() => [
    { title: 'Call stack', items: this.step().stack, order: 'Top frame listed last' },
    { title: 'Web APIs', items: this.step().timers, order: 'Pending browser timers' },
    {
      title: 'Microtask queue',
      items: this.step().microtasks,
      order: 'Next callback listed first',
    },
    { title: 'Task queue', items: this.step().tasks, order: 'Next task in this example' },
    { title: 'Console output', items: this.step().output, order: 'Log order' },
  ]);

  private readonly progress = inject(Progress);
  private playback?: Subscription;
  private browserRun = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.playback?.unsubscribe();
      this.browserRun++;
    });
  }

  protected configure(scenario: Scenario, delay: number): void {
    this.reset();
    this.scenario.set(scenario);
    this.delay.set(delay);
  }

  protected setSpeed(speed: number): void {
    this.speed.set(speed);
    if (this.playing()) this.play();
  }

  protected play(): void {
    this.pause();
    if (this.position() === this.lastIndex()) this.position.set(0);
    this.playing.set(true);
    const interval = 1400 / this.speed();
    this.playback = timer(interval, interval).subscribe(() => this.advance(this.position() + 1));
  }

  protected pause(): void {
    this.playback?.unsubscribe();
    this.playing.set(false);
  }

  protected seek(index: number): void {
    this.pause();
    this.advance(index);
  }

  protected reset(): void {
    this.seek(0);
    this.browserRun++;
    this.browserRunning.set(false);
    this.browserOutput.set(null);
  }

  protected async run(): Promise<void> {
    const run = ++this.browserRun;
    this.browserOutput.set(null);
    this.browserRunning.set(true);
    const result = await runBrowserExample(this.scenario(), this.delay());
    if (run === this.browserRun) {
      this.browserOutput.set(result);
      this.browserRunning.set(false);
    }
  }

  protected recordPractice(): void {
    this.progress.record(eventLoop.id, 'practice');
  }

  private advance(index: number): void {
    const position = Math.max(0, Math.min(index, this.lastIndex()));
    this.position.set(position);
    if (position === this.lastIndex()) {
      this.pause();
      this.progress.record(eventLoop.id, 'lab');
    }
  }
}
