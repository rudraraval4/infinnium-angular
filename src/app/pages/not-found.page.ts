import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Page } from '../core/page';

@Component({ selector: 'app-not-found', imports: [RouterLink], host: { style: 'display: contents' },
  template: `<section class="art-head deep" data-tone="dark"><div class="wrap"><h1>This page does not exist</h1><p class="actions"><a class="btn" routerLink="/">Go to the homepage</a></p></div></section>` })
export class NotFoundPage extends Page {}
