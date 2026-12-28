import { Injectable, NgZone, inject } from '@angular/core';
import { engine } from '../../generated/engine';

/** Code that only defines things. It is loaded once and shared by all pages. */
const LIBRARIES = new Set(['matter', 'worlds', 'scenes', 'person', 'modes', 'data', 'redaction', 'aggregate']);

type Stoppable = Record<string, unknown>;
declare global { interface Window { FourIG?: Record<string, unknown>; } }

/**
 * Runs the 3D scenes and small interactions of a page, and stops them when the visitor leaves.
 * They run outside Angular's zone, so 60 drawings a second never trigger change detection.
 */
@Injectable({ providedIn: 'root' })
export class PageRunner {
  private readonly zone = inject(NgZone);
  private readonly loaded = new Set<string>();
  private stopCurrent: () => void = () => {};
  private visit = 0;
  /** Add ?still to an address to see the version for people who turn off motion. */
  private readonly still = new URLSearchParams(location.search).has('still');

  /** Starts the scripts of one page, in order. */
  async start(scripts: string[]): Promise<void> {
    this.stop();
    const visit = this.visit;
    this.freshCanvas();
    const parts = await Promise.all(scripts.map(name => engine[name]().then(m => ({ name, run: m.default }))));
    if (visit !== this.visit) return; // the visitor already moved on
    await this.zone.runOutsideAngular(async () => {
      const page = this.stoppable();
      this.stopCurrent = page.stop;
      const shared = (window.FourIG ??= {});
      delete shared['extra']; // the breach story adds its own scene, for its own page only
      for (const { name, run } of parts) {
        if (LIBRARIES.has(name)) { if (!this.loaded.has(name)) { this.loaded.add(name); run(window); } }
        else run(page.hooks);
      }
      document.documentElement.dataset['page'] = String(visit); // for tests: the page has started
      if (!document.documentElement.classList.contains('may-live')) document.getElementById('story')?.classList.remove('live');
    });
  }

  /** Scripts that live as long as the app, such as the menu. */
  async startForever(name: string): Promise<void> {
    const m = await engine[name]();
    this.zone.runOutsideAngular(() => m.default(window));
  }

  stop(): void {
    this.visit++;
    this.stopCurrent();
    this.stopCurrent = () => {};
  }

  /** Each page gets a new canvas; the old graphics memory is given back. */
  private freshCanvas(): void {
    const next = document.createElement('canvas');
    next.id = 'sky';
    next.setAttribute('aria-hidden', 'true');
    document.getElementById('sky')?.replaceWith(next);
    if (this.still) document.documentElement.dataset['still'] = '1';
    const root = document.documentElement.classList;
    root.remove('live-sky');
    const live = root.toggle('may-live', 'WebGL2RenderingContext' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches && !this.still);
    // scroll stories take their full height at once, so nothing jumps while the scene loads
    if (live) document.getElementById('story')?.classList.add('live');
  }

  /** The browser functions a page may use, each remembered so it can be undone. */
  private stoppable(): { hooks: Stoppable; stop: () => void } {
    const undo: (() => void)[] = [], off = new AbortController(), frames = new Set<number>(), timers = new Set<number>();
    let alive = true;
    const listen = (target: EventTarget) => (type: string, fn: EventListenerOrEventListenerObject, options?: AddEventListenerOptions | boolean) =>
      target.addEventListener(type, fn, { ...(typeof options === 'object' ? options : { capture: !!options }), signal: off.signal });
    const doc = new Proxy(document, {
      get: (target, key) => {
        if (key === 'addEventListener') return listen(target);
        const value = Reflect.get(target, key, target);
        return typeof value === 'function' ? value.bind(target) : value;
      },
      set: (target, key, value) => Reflect.set(target, key, value, target),
    });
    const watcher = <T extends { disconnect(): void }>(Type: new (...args: never[]) => T) =>
      function (...args: unknown[]) { const w = new (Type as unknown as new (...a: unknown[]) => T)(...args); undo.push(() => w.disconnect()); return w; };
    const hooks: Stoppable = {
      document: doc,
      addEventListener: listen(window),
      requestAnimationFrame: (fn: FrameRequestCallback) => {
        if (!alive) return 0;
        const id = requestAnimationFrame(t => { frames.delete(id); if (alive) fn(t); });
        frames.add(id);
        return id;
      },
      cancelAnimationFrame: (id: number) => { frames.delete(id); cancelAnimationFrame(id); },
      setTimeout: (fn: () => void, ms?: number) => {
        if (!alive) return 0;
        const id = window.setTimeout(() => { timers.delete(id); if (alive) fn(); }, ms);
        timers.add(id);
        return id;
      },
      clearTimeout: (id: number) => { timers.delete(id); clearTimeout(id); },
      setInterval: (fn: () => void, ms?: number) => { if (!alive) return 0; const id = window.setInterval(fn, ms); undo.push(() => clearInterval(id)); return id; },
      clearInterval: (id: number) => clearInterval(id),
      IntersectionObserver: watcher(IntersectionObserver),
      ResizeObserver: watcher(ResizeObserver),
    };
    const stop = () => {
      alive = false;
      off.abort();
      frames.forEach(id => cancelAnimationFrame(id));
      timers.forEach(id => clearTimeout(id));
      undo.forEach(fn => fn());
      const sky = document.getElementById('sky') as HTMLCanvasElement | null;
      sky?.addEventListener('webglcontextlost', e => e.stopImmediatePropagation(), true); // our own doing, not a fault
      if (document.documentElement.classList.contains('live-sky')) sky?.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();
    };
    return { hooks, stop };
  }
}
