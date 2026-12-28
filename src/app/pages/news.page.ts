import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Page } from '../core/page';

@Component({ selector: 'app-news', imports: [RouterLink], templateUrl: '../../generated/pages/news.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class NewsPage extends Page {}
