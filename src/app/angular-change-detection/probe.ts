import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Directive,
  inject,
  input,
  signal,
} from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CheckTrace } from './check-trace';

@Directive()
abstract class ViewProbe {
  readonly profile = input.required<{ visits: number }>();
  protected abstract readonly strategy: 'Eager' | 'OnPush';
  protected abstract readonly strategyLabel: string;
  protected readonly templateSignal = signal(0);
  protected readonly stream = new BehaviorSubject(0);
  protected plain = 0;
  protected localClicks = 0;
  private readonly trace = inject(CheckTrace);
  private readonly cdr = inject(ChangeDetectorRef);

  protected templateMarker(): string {
    // Record template execution without changing the value of the binding.
    this.trace.observe(this.strategy);
    return this.strategy;
  }

  protected localEvent(): void {
    this.trace.start(
      `${this.strategy} child event`,
      'The bound click makes its own view eligible for checking.',
    );
    this.localClicks++;
  }

  incrementSignal(): void {
    this.templateSignal.update((value) => value + 1);
  }

  emitValue(): void {
    this.stream.next(this.stream.value + 1);
  }

  markPlainField(): void {
    this.plain++;
    this.cdr.markForCheck();
  }

  reset(): void {
    this.plain = 0;
    this.localClicks = 0;
    this.templateSignal.set(0);
    this.stream.next(0);
    this.cdr.markForCheck();
  }
}

@Component({
  selector: 'app-eager-probe',
  imports: [AsyncPipe],
  // eslint-disable-next-line @angular-eslint/prefer-on-push-component-change-detection -- The lab compares both strategies.
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './probe.html',
  styleUrl: './probe.scss',
})
export class EagerProbe extends ViewProbe {
  protected readonly strategy = 'Eager';
  protected readonly strategyLabel = 'Legacy Default strategy';
}

@Component({
  selector: 'app-on-push-probe',
  imports: [AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './probe.html',
  styleUrl: './probe.scss',
})
export class OnPushProbe extends ViewProbe {
  protected readonly strategy = 'OnPush';
  protected readonly strategyLabel = 'Default for new Angular 22 components';
}
