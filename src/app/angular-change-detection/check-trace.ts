import { Injectable } from '@angular/core';

type View = 'Eager' | 'OnPush';

export interface CheckResult {
  action: string;
  reason: string;
  views: readonly View[];
}

@Injectable()
export class CheckTrace {
  private pending?: { action: string; reason: string; views: Set<View> };

  start(action: string, reason: string): void {
    this.pending = { action, reason, views: new Set() };
  }

  observe(view: View): void {
    this.pending?.views.add(view);
  }

  take(): CheckResult | undefined {
    const pending = this.pending;
    this.pending = undefined;
    if (pending)
      return { action: pending.action, reason: pending.reason, views: [...pending.views] };
    return undefined;
  }
}
