import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Page } from '../core/page';
import { Article, news } from '../../generated/content';

/** One component for all news articles. Later the articles can come from the company's own news system. */
@Component({
  selector: 'app-article', imports: [RouterLink], host: { style: 'display: contents' }, preserveWhitespaces: true,
  template: `<section [class]="'art-head ' + colour" [attr.data-tone]="colour === 'deep' ? 'dark' : 'light'"><div class="wrap"><p class="crumb"><a routerLink="/resources/news-and-events">News and events</a> / <time>{{ a.date }}</time></p><h1>{{ a.title }}</h1></div></section>
    <article class="art-body" data-tone="light"><div class="wrap">@for (p of a.body; track $index) {<p [class.first]="$first">{{ p }}</p>}<p class="after"><a [routerLink]="next.path">Next: {{ next.title }}</a></p></div></article>`,
})
export class ArticlePage extends Page {
  readonly a: Article = inject(ActivatedRoute).snapshot.data['article'];
  private readonly index = news.indexOf(this.a);
  readonly next = news[(this.index + 1) % news.length];
  readonly colour = ['coral', 'mint', 'deep'][this.index % 3];
}
