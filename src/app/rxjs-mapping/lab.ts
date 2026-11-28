import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { Subscription, timer } from 'rxjs';
import { Progress } from '../progress';
import { Practice } from '../shared/practice';
import { rxjsMapping } from '../topics';
import { questions } from './questions';
import { presets, Request, requestTrace } from './trace';

@Component({ imports: [Practice], templateUrl: './lab.html', styleUrl: './lab.scss' })
export class Lab {
  protected readonly presets = presets;
  protected readonly requests = signal<readonly Request[]>(presets[0].requests);
  protected readonly concurrency = signal(3);
  protected readonly recover = signal(true);
  protected readonly speed = signal(1);
  protected readonly position = signal(0);
  protected readonly playing = signal(false);
  protected readonly trace = computed(() =>
    requestTrace(this.requests(), this.concurrency(), this.recover()),
  );
  protected readonly time = computed(() => this.trace().times[this.position() - 1]);
  protected readonly lanes = computed(() => this.trace().frames[this.position()]);
  protected readonly questions = questions;
  private readonly progress = inject(Progress);
  private playback?: Subscription;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.playback?.unsubscribe());
  }

  protected load(requests: readonly Request[]): void {
    this.seek(0);
    this.requests.set(requests);
    this.concurrency.set(3);
    this.recover.set(true);
  }

  protected update(id: string, patch: Partial<Omit<Request, 'id'>>): void {
    this.seek(0);
    this.requests.update((requests) =>
      requests.map((request) => (request.id === id ? { ...request, ...patch } : request)),
    );
  }

  protected updateTime(id: string, field: 'arrival' | 'delay', input: HTMLInputElement): void {
    if (input.validity.valid && Number.isFinite(input.valueAsNumber)) {
      this.update(id, { [field]: input.valueAsNumber });
    } else {
      input.value = String(this.requests().find((request) => request.id === id)![field]);
    }
  }

  protected seek(position: number): void {
    this.pause();
    this.advance(position);
  }

  protected play(): void {
    this.pause();
    if (this.position() >= this.trace().times.length) this.position.set(0);
    const interval = 1000 / this.speed();
    this.playing.set(true);
    this.playback = timer(interval, interval).subscribe(() => this.advance(this.position() + 1));
  }

  protected pause(): void {
    this.playback?.unsubscribe();
    this.playing.set(false);
  }

  protected mastered(): void {
    this.progress.record(rxjsMapping.id, 'practice');
  }

  private advance(position: number): void {
    const end = this.trace().times.length;
    this.position.set(Math.max(0, Math.min(position, end)));
    if (this.position() === end) {
      this.pause();
      this.progress.record(rxjsMapping.id, 'lab');
    }
  }
}
