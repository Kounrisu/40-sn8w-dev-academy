import { describe, expect, it } from 'vitest';
import { createSignalDemo } from './model';

describe('Angular signal graph', () => {
  it('evaluates lazily, memoizes, and replaces inactive dependencies', () => {
    const demo = createSignalDemo();
    expect(demo.snapshot().evaluations).toBe(0);
    expect(demo.result()).toBe(4);
    demo.right.set(20);
    expect(demo.result()).toBe(4);
    expect(demo.snapshot().evaluations).toBe(1);
    demo.branch.set('right');
    expect(demo.snapshot().evaluations).toBe(1);
    expect(demo.result()).toBe(40);
    demo.left.set(9);
    expect(demo.result()).toBe(40);
    expect(demo.snapshot()).toEqual({
      evaluations: 2,
      lastRead: { branch: 'right', value: 40, diagnostic: 0 },
    });
  });

  it('samples untracked data only when evaluation is otherwise needed', () => {
    const demo = createSignalDemo();
    demo.result();
    demo.diagnostic.set(5);
    demo.left.set(2);
    demo.result();
    expect(demo.snapshot()).toMatchObject({ evaluations: 1, lastRead: { diagnostic: 0 } });
    demo.left.update((value) => value + 1);
    expect(demo.result()).toBe(6);
    expect(demo.snapshot()).toMatchObject({ evaluations: 2, lastRead: { diagnostic: 5 } });
  });

  it('preserves the cached total for a same-reference write', () => {
    const demo = createSignalDemo();
    expect(demo.total()).toBe(5);
    const original = demo.basket();
    original.quantity++;
    demo.basket.set(original);
    expect(demo.total()).toBe(5);
    demo.basket.update((current) => ({ ...current, quantity: current.quantity + 1 }));
    expect(demo.total()).toBe(15);
  });
});
