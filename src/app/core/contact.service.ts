import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface ContactRequest { name: string; email: string; topic: string; message: string; }

/** Demo only: nothing is sent. To make the form real, call the company's own address here with HttpClient. */
@Injectable({ providedIn: 'root' })
export class ContactService {
  send(_request: ContactRequest): Observable<string> { return of('This is a demo. Nothing was sent.'); }
}
