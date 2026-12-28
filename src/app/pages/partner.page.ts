import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Page } from '../core/page';
import { ContactFormComponent } from '../shared/contact-form.component';

@Component({ selector: 'app-partner', imports: [RouterLink, ContactFormComponent], templateUrl: '../../generated/pages/partner.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class PartnerPage extends Page {}
