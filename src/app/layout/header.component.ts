import { AfterViewInit, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter, map } from 'rxjs';
import { PageRunner } from '../core/page-runner';

@Component({ selector: 'app-header', imports: [RouterLink, RouterLinkActive], templateUrl: '../../generated/pages/header.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class HeaderComponent implements AfterViewInit {
  private readonly router = inject(Router);
  private readonly runner = inject(PageRunner);
  private readonly url = toSignal(this.router.events.pipe(filter(e => e instanceof NavigationEnd), map(() => this.router.url)), { initialValue: this.router.url });
  /** Which menu the current page belongs to: products, solutions or resources. */
  readonly section = computed(() => this.url().split(/[/?#]/)[1]);

  ngAfterViewInit(): void { void this.runner.startForever('nav'); }
}
