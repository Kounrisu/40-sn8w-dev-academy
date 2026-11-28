import { Injectable, signal } from '@angular/core';

type Activity = 'lab' | 'docs' | 'practice';

@Injectable({ providedIn: 'root' })
export class Progress {
  private readonly key = 'sn8w-academy-progress-v1';
  private readonly completed = signal(this.load());

  has(topic: string, activity: Activity): boolean {
    return this.completed().includes(`${topic}:${activity}`);
  }

  record(topic: string, activity: Activity): void {
    if (this.has(topic, activity)) return;

    const next = [...this.completed(), `${topic}:${activity}`];
    this.completed.set(next);
    try {
      localStorage.setItem(this.key, JSON.stringify(next));
    } catch {
      // Progress remains available in memory when storage is unavailable.
    }
  }

  private load(): string[] {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(this.key) ?? '[]');
      return Array.isArray(value) ? value.filter((entry) => typeof entry === 'string') : [];
    } catch {
      return [];
    }
  }
}
