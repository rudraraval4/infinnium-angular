import { Component, ElementRef, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ContactService } from '../core/contact.service';

type Field = 'name' | 'email' | 'topic';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  host: { style: 'display: contents' },
  preserveWhitespaces: true,
  template: `<form id="contact-form" novalidate [formGroup]="form" (ngSubmit)="submit()">
          <p class="field"><label for="f-name">Name</label><input id="f-name" formControlName="name" autocomplete="name" aria-describedby="e-name" [attr.aria-invalid]="error('name') ? true : null"><span class="err" id="e-name">{{ error('name') }}</span></p>
          <p class="field"><label for="f-email">Work email</label><input id="f-email" type="email" formControlName="email" autocomplete="email" aria-describedby="e-email" [attr.aria-invalid]="error('email') ? true : null"><span class="err" id="e-email">{{ error('email') }}</span></p>
          <p class="field"><label for="f-topic">What do you need help with?</label>
            <select id="f-topic" formControlName="topic" aria-describedby="e-topic" [attr.aria-invalid]="error('topic') ? true : null">
              <option value="">Choose one</option>@for (t of topics; track t[0]) {<option [value]="t[0]">{{ t[1] }}</option>}
            </select><span class="err" id="e-topic">{{ error('topic') }}</span></p>
          <p class="field"><label for="f-message">Your message <span>(optional)</span></label><textarea id="f-message" formControlName="message" rows="2"></textarea></p>
          <p class="consent">By sending this, you agree to the <a href="https://infinnium.com/privacy-policy">privacy policy</a> and to hearing from Infinnium.</p>
          <button class="btn" type="submit">{{ submitLabel() }}</button>
          <p class="form-done" id="form-done" role="status" tabindex="-1">{{ done() }}</p>
        </form>`,
})
export class ContactFormComponent {
  readonly submitLabel = input('Book a demo');
  readonly topics = [['breach', 'We had a data breach'], ['dsar', 'Someone asked for their data'], ['lawsuit', 'We have a lawsuit or investigation'], ['governance', 'We keep too much data'], ['partner', 'We want to be a partner'], ['other', 'Something else']];
  readonly done = signal('');
  readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/)] }),
    topic: new FormControl('', { nonNullable: true, validators: Validators.required }),
    message: new FormControl('', { nonNullable: true }),
  });
  private readonly contact = inject(ContactService);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly messages: Record<Field, string> = { name: 'Enter your name.', email: 'Enter an email address like name@company.com.', topic: 'Choose what you need help with.' };
  private tried = false;

  error(field: Field): string { return this.tried && this.form.controls[field].invalid ? this.messages[field] : ''; }

  submit(): void {
    this.tried = true;
    this.done.set('');
    const wrong = (['name', 'email', 'topic'] as Field[]).find(f => this.form.controls[f].invalid);
    if (wrong) { this.host.querySelector<HTMLElement>('#f-' + wrong)?.focus(); return; }
    this.contact.send(this.form.getRawValue()).subscribe(text => {
      this.form.reset();
      this.tried = false;
      this.done.set(text);
      setTimeout(() => this.host.querySelector<HTMLElement>('#form-done')?.focus());
    });
  }
}
