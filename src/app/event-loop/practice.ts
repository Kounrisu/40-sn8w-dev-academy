import { Component, computed, input, output, signal } from '@angular/core';

export interface Question {
  id: string;
  prompt: string;
  choices: readonly string[];
  answer: number;
  explanation: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Advanced';
}

@Component({
  selector: 'app-practice',
  template: `
    <section class="practice" aria-labelledby="practice-title">
      <h2 id="practice-title">Practice questions</h2>
      <label
        >Difficulty
        <select #difficultySelect (change)="difficulty.set(difficultySelect.value)">
          <option value="">All levels</option>
          <option>Foundation</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
      </label>
      @for (question of visible(); track question.id) {
        <fieldset class="panel question">
          <legend>{{ question.prompt }}</legend>
          <p class="eyebrow">{{ question.difficulty }}</p>
          @for (choice of question.choices; track choice; let index = $index) {
            <label class="choice">
              <input
                type="radio"
                [name]="question.id"
                [checked]="selected()[question.id] === index"
                (change)="select(question.id, index)"
              />
              {{ choice }}
            </label>
          }
          <button
            type="button"
            [disabled]="selected()[question.id] === undefined"
            (click)="check(question)"
          >
            Check answer
          </button>
          <div role="status">
            @if (checked()[question.id] !== undefined) {
              <p>
                <strong>{{
                  checked()[question.id] === question.answer ? 'Correct.' : 'Try again.'
                }}</strong>
                {{ question.explanation }}
              </p>
            }
          </div>
        </fieldset>
      }
    </section>
  `,
})
export class Practice {
  readonly questions = input.required<readonly Question[]>();
  readonly mastered = output();
  protected readonly difficulty = signal('');
  protected readonly selected = signal<Partial<Record<string, number>>>({});
  protected readonly checked = signal<Partial<Record<string, number>>>({});
  protected readonly visible = computed(() =>
    this.questions().filter(
      (question) => !this.difficulty() || question.difficulty === this.difficulty(),
    ),
  );

  protected select(id: string, answer: number): void {
    this.selected.update((current) => ({ ...current, [id]: answer }));
    this.checked.update((current) => ({ ...current, [id]: undefined }));
  }

  protected check(question: Question): void {
    this.checked.update((current) => ({ ...current, [question.id]: this.selected()[question.id] }));
    if (this.questions().every(({ id, answer }) => this.checked()[id] === answer))
      this.mastered.emit();
  }
}
