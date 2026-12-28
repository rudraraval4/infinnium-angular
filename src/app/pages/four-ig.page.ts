import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Page } from '../core/page';
import { ContactFormComponent } from '../shared/contact-form.component';

@Component({ selector: 'app-four-ig', imports: [RouterLink, ContactFormComponent], templateUrl: '../../generated/pages/4ig.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class FourIgPage extends Page {}
