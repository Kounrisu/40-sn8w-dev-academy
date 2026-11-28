import { DOCUMENT } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  Scroll,
} from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { searchDocumentation } from './documentation-search';
import { topics } from './topics';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly query = signal('');
  protected readonly docsResults = computed(() => searchDocumentation(this.query()));
  protected readonly groups = computed(() => {
    const query = this.query().trim().toLowerCase();
    const matches = topics.filter(({ category, title, description }) =>
      [category, title, description].join(' ').toLowerCase().includes(query),
    );
    const groups = new Map<string, (typeof topics)[number][]>();
    for (const topic of matches) {
      const group = groups.get(topic.category) ?? [];
      group.push(topic);
      groups.set(topic.category, group);
    }
    return [...groups];
  });

  protected readonly menuOpen = signal(false);
  protected readonly theme = signal<'system' | 'light' | 'dark'>('system');
  private readonly document = inject(DOCUMENT);

  constructor() {
    try {
      const stored = localStorage.getItem('sn8w-theme');
      if (stored === 'light' || stored === 'dark') this.setTheme(stored);
    } catch {
      // The system theme remains available when storage is unavailable.
    }
    const router = inject(Router);
    router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.menuOpen.set(false);
        this.query.set('');
        if (!router.parseUrl(event.urlAfterRedirects).fragment) {
          this.document.getElementById('main')?.focus();
          this.document.defaultView?.scrollTo(0, 0);
        }
      });
    router.events
      .pipe(
        filter((event) => event instanceof Scroll),
        takeUntilDestroyed(),
      )
      .subscribe(({ anchor }) => {
        const target = anchor && this.document.getElementById(anchor);
        if (target) {
          target.tabIndex = -1;
          target.focus({ preventScroll: true });
        }
      });
  }

  protected skipToContent(event: MouseEvent): void {
    event.preventDefault();
    this.document.getElementById('main')?.focus();
  }

  protected setTheme(theme: 'system' | 'light' | 'dark'): void {
    this.theme.set(theme);
    this.document.documentElement.dataset['theme'] = theme;
    try {
      localStorage.setItem('sn8w-theme', theme);
    } catch {
      // The theme can still be applied for the current visit.
    }
  }
}
