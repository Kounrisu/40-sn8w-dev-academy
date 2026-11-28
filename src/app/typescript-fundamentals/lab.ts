import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Progress } from '../progress';
import { Practice } from '../shared/practice';
import { typescriptFundamentals } from '../topics';
import { compilerVersion, examples } from './examples.generated';
import { questions } from './questions';

type Prediction = 'pass' | 'fail';

@Component({ imports: [Practice, RouterLink], templateUrl: './lab.html', styleUrl: './lab.scss' })
export class Lab {
  protected readonly groups = ['Generics', 'Narrowing', 'Utility types'];
  protected readonly group = signal(this.groups[0]);
  protected readonly available = computed(() =>
    examples.filter(({ group }) => group === this.group()),
  );
  protected readonly selected = signal(0);
  protected readonly example = computed(() => this.available()[this.selected()]);
  protected readonly lines = computed(() => this.example().source.split('\n'));
  protected readonly prediction = signal<Prediction | null>(null);
  protected readonly revealed = signal(false);
  protected readonly visited = signal<ReadonlySet<string>>(new Set());
  protected readonly invalidLines = computed(
    () => new Set(this.example().diagnostics.map(({ line }) => line)),
  );
  protected readonly compilerVersion = compilerVersion;
  protected readonly questions = questions;
  private readonly progress = inject(Progress);

  protected chooseGroup(group: string): void {
    this.group.set(group);
    this.chooseExample(0);
  }

  protected chooseExample(index: number): void {
    this.selected.set(index);
    this.prediction.set(null);
    this.revealed.set(false);
  }

  protected check(): void {
    this.revealed.set(true);
    const groups = new Set(this.visited());
    groups.add(this.group());
    this.visited.set(groups);
    if (groups.size === this.groups.length) this.progress.record(typescriptFundamentals.id, 'lab');
  }

  protected mastered(): void {
    this.progress.record(typescriptFundamentals.id, 'practice');
  }
}
