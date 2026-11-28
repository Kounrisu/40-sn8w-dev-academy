import { Component, effect, inject, signal, untracked } from '@angular/core';
import { Progress } from '../progress';
import { Practice } from '../shared/practice';
import { angularSignals } from '../topics';
import { createSignalDemo } from './model';
import { questions } from './questions';

@Component({ imports: [Practice], templateUrl: './lab.html', styleUrl: './lab.scss' })
export class Lab {
  protected readonly demo = signal(createSignalDemo());
  protected readonly snapshot = signal(this.demo().snapshot());
  protected readonly watching = signal(false);
  protected readonly effectRuns = signal(0);
  protected readonly history = signal<{ id: number; message: string }[]>([]);
  protected readonly basketTotal = signal(this.demo().total());
  protected readonly questions = questions;
  private readonly progress = inject(Progress);
  private logId = 0;

  constructor() {
    effect((onCleanup) => {
      if (!this.watching()) return;
      const current = this.demo();
      const value = current.result();
      untracked(() => {
        this.effectRuns.update((runs) => runs + 1);
        this.snapshot.set(current.snapshot());
        this.log(`Effect observed ${value}.`);
      });
      onCleanup(() =>
        untracked(() => {
          if (this.demo() === current) this.log(`Effect cleaned up its work for ${value}.`);
        }),
      );
    });
  }

  protected increment(side: 'left' | 'right'): void {
    const source = this.demo()[side];
    source.update((value) => value + 1);
    this.log(`${side}.update() → ${source()}.`);
  }

  protected writeSame(): void {
    const demo = this.demo();
    const source = demo[demo.branch()];
    source.set(source());
    this.log('set() received the current value. Angular equality suppressed the change.');
  }

  protected choose(branch: 'left' | 'right'): void {
    this.demo().branch.set(branch);
    this.log(`branch.set("${branch}").`);
    if (this.snapshot().evaluations > 0) this.progress.record(angularSignals.id, 'lab');
  }

  protected incrementDiagnostic(): void {
    this.demo().diagnostic.update((value) => value + 1);
    this.log('Updated the diagnostic signal read through untracked().');
  }

  protected read(): void {
    const demo = this.demo();
    const value = demo.result();
    this.snapshot.set(demo.snapshot());
    this.log(`Read computed() → ${value}.`);
  }

  protected toggleEffect(): void {
    this.watching.update((watching) => !watching);
    this.log(this.watching() ? 'Enabled the component effect.' : 'Disabled the component effect.');
  }

  protected updateBasket(immutable: boolean): void {
    const { basket, total } = this.demo();
    if (immutable) {
      basket.update((current) => ({ ...current, quantity: current.quantity + 1 }));
    } else {
      const current = basket();
      current.quantity++;
      basket.set(current);
    }
    this.basketTotal.set(total());
  }

  protected reset(): void {
    this.watching.set(false);
    const demo = createSignalDemo();
    this.demo.set(demo);
    this.snapshot.set(demo.snapshot());
    this.effectRuns.set(0);
    this.basketTotal.set(demo.total());
    this.history.set([]);
  }

  protected mastered(): void {
    this.progress.record(angularSignals.id, 'practice');
  }

  private log(message: string): void {
    const id = ++this.logId;
    this.history.update((items) => [{ id, message }, ...items].slice(0, 12));
  }
}
