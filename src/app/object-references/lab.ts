import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { Subscription, timer } from 'rxjs';
import { Progress } from '../progress';
import { Practice } from '../shared/practice';
import { objectReferences } from '../topics';
import { questions } from './questions';
import { referenceTrace, Scenario, scenarios } from './trace';

@Component({
  imports: [Practice],
  templateUrl: './lab.html',
  styleUrl: './lab.scss',
})
export class Lab {
  protected readonly scenarios = scenarios;
  protected readonly scenario = signal<Scenario>('shared');
  protected readonly level = signal(2);
  protected readonly speed = signal(1);
  protected readonly position = signal(0);
  protected readonly playing = signal(false);
  protected readonly trace = computed(() => referenceTrace(this.scenario(), this.level()));
  protected readonly step = computed(() => this.trace().steps[this.position()]);
  protected readonly rootIds = computed(
    () => new Set(this.step().variables.map(({ target }) => target)),
  );
  protected readonly lastIndex = computed(() => this.trace().steps.length - 1);
  protected readonly questions = questions;

  private readonly progress = inject(Progress);
  private playback?: Subscription;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.pause());
  }

  protected selectScenario(id: string): void {
    const scenario = this.scenarios.find((option) => option.id === id);
    if (scenario) {
      this.seek(0);
      this.scenario.set(scenario.id);
    }
  }

  protected setLevel(level: number): void {
    this.seek(0);
    this.level.set(level);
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

  protected recordPractice(): void {
    this.progress.record(objectReferences.id, 'practice');
  }

  private advance(index: number): void {
    const position = Math.max(0, Math.min(index, this.lastIndex()));
    this.position.set(position);
    if (position === this.lastIndex()) {
      this.pause();
      this.progress.record(objectReferences.id, 'lab');
    }
  }
}
