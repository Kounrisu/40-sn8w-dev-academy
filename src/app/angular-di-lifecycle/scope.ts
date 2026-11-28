import {
  afterNextRender,
  AfterContentInit,
  AfterViewInit,
  Component,
  inject,
  Injectable,
  InjectionToken,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  signal,
  SimpleChanges,
} from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LabService {
  readonly name: string = 'Root service';
}

@Injectable()
class LocalService extends LabService {
  override readonly name = 'Local service';
}

const CONFIG = new InjectionToken<{ scope: string }>('Demo configuration', {
  providedIn: 'root',
  factory: () => ({ scope: 'Root' }),
});
const ALIAS = new InjectionToken<LabService>('Alias', {
  providedIn: 'root',
  factory: () => inject(LabService),
});
const SUMMARY = new InjectionToken<string>('Scope summary', {
  providedIn: 'root',
  factory: () => inject(CONFIG).scope + ' factory result',
});
const PLUGINS = new InjectionToken<readonly string[]>('Plugins');

@Injectable()
export class HookLog {
  readonly events = signal<{ id: number; scope: string; message: string }[]>([]);
  private id = 0;

  add(scope: string, message: string): void {
    const entry = { scope, message, id: ++this.id };
    // Publish after the current render so the journal does not change checked bindings.
    queueMicrotask(() => this.events.update((items) => [...items, entry].slice(-40)));
  }
}

@Component({
  selector: 'app-hook-probe',
  template: `
    <p>
      Rendered input <strong>{{ value }}</strong>
    </p>
    <p>
      Resolved scope inside probe <strong>{{ scope }}</strong>
    </p>
  `,
})
export class HookProbe implements OnChanges, OnInit, AfterContentInit, AfterViewInit, OnDestroy {
  @Input({ required: true }) value = 0;
  protected readonly scope = inject(CONFIG).scope;
  private readonly log = inject(HookLog);

  constructor() {
    this.record('constructor');
    afterNextRender(() => this.record('afterNextRender'));
  }

  ngOnChanges(changes: SimpleChanges): void {
    const change = changes['value'];
    this.record(
      `ngOnChanges (${change.firstChange ? 'first value' : change.previousValue} → ${change.currentValue})`,
    );
  }
  ngOnInit(): void {
    this.record('ngOnInit');
  }
  ngAfterContentInit(): void {
    this.record('ngAfterContentInit');
  }
  ngAfterViewInit(): void {
    this.record('ngAfterViewInit');
  }
  ngOnDestroy(): void {
    this.record('ngOnDestroy');
  }

  private record(message: string): void {
    this.log.add(this.scope, message);
  }
}

@Component({
  selector: 'app-scope-panel',
  imports: [HookProbe],
  templateUrl: './scope.html',
})
export class ScopePanel {
  @Input({ required: true }) mounted = false;
  @Input({ required: true }) value = 0;
  protected readonly config = inject(CONFIG);
  protected readonly service = inject(LabService);
  protected readonly alias = inject(ALIAS);
  protected readonly summary = inject(SUMMARY);
  protected readonly plugins = inject(PLUGINS, { optional: true });
}

@Component({
  selector: 'app-local-scope',
  imports: [ScopePanel],
  template: '<app-scope-panel [mounted]="mounted" [value]="value" />',
  providers: [
    { provide: CONFIG, useValue: { scope: 'Local' } },
    { provide: LabService, useClass: LocalService },
    { provide: ALIAS, useExisting: LabService },
    { provide: SUMMARY, useFactory: () => inject(CONFIG).scope + ' factory result' },
    { provide: PLUGINS, useValue: 'logger', multi: true },
    { provide: PLUGINS, useValue: 'metrics', multi: true },
  ],
})
export class LocalScope {
  @Input({ required: true }) mounted = false;
  @Input({ required: true }) value = 0;
}
