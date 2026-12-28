import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Page } from '../core/page';

@Component({ selector: 'app-about', imports: [RouterLink], templateUrl: '../../generated/pages/about.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class AboutPage extends Page {}
