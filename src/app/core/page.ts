import { AfterViewInit, Directive, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PageRunner } from './page-runner';
import { pageMeta } from '../../generated/content';

/** What every page does: set its look on the body, then start and stop its scenes. */
@Directive()
export abstract class Page implements OnInit, AfterViewInit, OnDestroy {
  protected readonly runner = inject(PageRunner);
  private readonly path = addressOf(inject(Router).getCurrentNavigation()?.finalUrl?.toString() ?? inject(Router).url);

  ngOnInit(): void { document.body.className = pageMeta[this.path]?.bodyClass ?? 'teal'; }
  ngAfterViewInit(): void { void this.runner.start(pageMeta[this.path]?.scripts ?? ['matter', 'worlds', 'scenes', 'site']); }
  ngOnDestroy(): void { this.runner.stop(); }
}

export const addressOf = (url: string): string => url.split(/[?#]/)[0] || '/';
