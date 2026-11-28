import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';
import { App } from './app';
import { routes } from './app.routes';

describe('App shell', () => {
  it('renders the learning navigation and main landmark', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('nav[aria-label="Learning navigation"]')?.textContent).toContain(
      'Event Loop',
    );
    expect(element.querySelector('main#main')).not.toBeNull();
  });
});
