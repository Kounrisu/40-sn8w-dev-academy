import { computed, signal, untracked } from '@angular/core';

export function createSignalDemo() {
  const left = signal(2);
  const right = signal(10);
  const branch = signal<'left' | 'right'>('left');
  const diagnostic = signal(0);
  let lastRead: { branch: 'left' | 'right'; value: number; diagnostic: number } | undefined;
  let evaluations = 0;
  const result = computed(() => {
    const selected = branch();
    const value = (selected === 'left' ? left() : right()) * 2;
    evaluations++;
    // Non-reactive recording keeps the experimental counters out of the dependency graph.
    lastRead = { branch: selected, value, diagnostic: untracked(diagnostic) };
    return value;
  });

  const basket = signal({ quantity: 1 });
  const total = computed(() => basket().quantity * 5);

  return {
    left,
    right,
    branch,
    diagnostic,
    result,
    basket,
    total,
    snapshot: () => ({ lastRead, evaluations }),
  };
}
