import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { bank } from './bank';
import { correct, createSession, report, restoreSession, Session } from './session';

@Component({ imports: [RouterLink], templateUrl: './exam.html', styleUrl: './exam.scss' })
export class Exam {
  private readonly storageKey = 'sn8w-mock-assessment-v1';
  protected readonly session = signal(this.load());
  protected readonly now = signal(Date.now());
  protected readonly count = signal(bank.length);
  protected readonly minutes = signal(60);
  protected readonly confirming = signal(false);
  protected readonly currentQuestions = computed(() =>
    (this.session()?.ids ?? []).map((id) => bank.find((question) => question.id === id)!),
  );
  protected readonly current = computed(() => this.currentQuestions()[this.session()?.index ?? 0]);
  protected readonly answered = computed(
    () => Object.values(this.session()?.answers ?? {}).filter((answer) => answer?.length).length,
  );
  protected readonly summary = computed(() =>
    report(this.currentQuestions(), this.session()?.answers ?? {}),
  );
  protected readonly timeLabel = computed(() => {
    const seconds = Math.ceil(Math.max(0, (this.session()?.deadline ?? 0) - this.now()) / 1000);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  });
  protected readonly correct = correct;

  constructor() {
    this.tick();
    interval(1000)
      .pipe(takeUntilDestroyed(inject(DestroyRef)))
      .subscribe(() => this.tick());
  }

  protected start(): void {
    this.now.set(Date.now());
    this.save(createSession(this.count(), this.minutes(), this.now()));
  }

  protected choose(index: number): void {
    this.tick();
    const session = this.session();
    const question = this.current();
    if (!session || session.finished || !question) return;
    const previous = session.answers[question.id] ?? [];
    const selected =
      question.answers.length === 1
        ? [index]
        : previous.includes(index)
          ? previous.filter((value) => value !== index)
          : [...previous, index];
    this.save({ ...session, answers: { ...session.answers, [question.id]: selected } });
  }

  protected jump(index: number): void {
    this.tick();
    const session = this.session();
    if (!session || session.finished || index < 0 || index >= session.ids.length) return;
    this.save({ ...session, index });
  }

  protected submit(): void {
    const session = this.session();
    if (session && !session.finished) this.save({ ...session, finished: true });
    this.confirming.set(false);
  }

  protected restart(): void {
    this.save(null);
  }

  private tick(): void {
    this.now.set(Date.now());
    const session = this.session();
    if (session && !session.finished && this.now() >= session.deadline) this.submit();
  }

  private load(): Session | null {
    try {
      return restoreSession(localStorage.getItem(this.storageKey));
    } catch {
      return null;
    }
  }

  private save(session: Session | null): void {
    this.session.set(session);
    try {
      if (session) localStorage.setItem(this.storageKey, JSON.stringify(session));
      else localStorage.removeItem(this.storageKey);
    } catch {
      // The assessment still works when storage is unavailable.
    }
  }
}
