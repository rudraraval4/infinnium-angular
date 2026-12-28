import { Component } from '@angular/core';
import { Page } from '../core/page';
import { ContactFormComponent } from '../shared/contact-form.component';

@Component({ selector: 'app-contact', imports: [ContactFormComponent], templateUrl: '../../generated/pages/contact.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class ContactPage extends Page {}
