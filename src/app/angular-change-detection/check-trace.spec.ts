import { describe, expect, it } from 'vitest';
import { CheckTrace } from './check-trace';

describe('Change detection check history', () => {
  it('captures each view once per action and clears the pending trace after reading', () => {
    const trace = new CheckTrace();
    trace.observe('OnPush');
    trace.start('Parent event', 'Parent notified Angular');
    trace.observe('Eager');
    trace.observe('Eager');
    expect(trace.take()).toEqual({
      action: 'Parent event',
      reason: 'Parent notified Angular',
      views: ['Eager'],
    });
    expect(trace.take()).toBeUndefined();
    trace.start('New reference', 'Child inputs changed');
    trace.observe('Eager');
    trace.observe('OnPush');
    expect(trace.take()?.views).toEqual(['Eager', 'OnPush']);
  });
});
