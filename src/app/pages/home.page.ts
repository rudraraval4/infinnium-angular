import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Page } from '../core/page';
import { ContactFormComponent } from '../shared/contact-form.component';

@Component({ selector: 'app-home', imports: [RouterLink, ContactFormComponent], templateUrl: '../../generated/pages/index.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class HomePage extends Page {}
