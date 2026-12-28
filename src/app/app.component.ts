import { Component, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, NavigationStart, Router, RouterOutlet, Scroll } from '@angular/router';
import { pageMeta } from '../generated/content';
import { addressOf } from './core/page';
import { FooterComponent } from './layout/footer.component';
import { HeaderComponent } from './layout/header.component';
import { SpriteComponent } from './layout/sprite.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent, SpriteComponent],
  host: { style: 'display: contents' },
  template: `<app-sprite />
  <a class="skip" href="#main" (click)="skip($event, main)">Skip to content</a>
  <canvas id="sky" aria-hidden="true"></canvas>
  <app-header />
  <main id="main" tabindex="-1" #main><router-outlet /></main>
  <app-footer />`,
})
export class AppComponent {
  constructor() {
    const router = inject(Router), title = inject(Title), meta = inject(Meta), root = document.documentElement.style;
    let from = '';
    router.events.subscribe(e => {
      // a new page starts at the top at once; links inside a page still glide
      if (e instanceof NavigationStart && addressOf(e.url) !== from) root.scrollBehavior = 'auto';
      if (e instanceof NavigationEnd) {
        from = addressOf(e.urlAfterRedirects);
        const page = pageMeta[from];
        title.setTitle(page?.title ?? 'Page not found | Infinnium');
        meta.updateTag({ name: 'description', content: page?.description ?? 'This page does not exist.' });
      }
      if (e instanceof Scroll) setTimeout(() => (root.scrollBehavior = ''), 60);
    });
  }

  skip(event: Event, main: HTMLElement): void { event.preventDefault(); main.focus(); main.scrollIntoView(); }
}
