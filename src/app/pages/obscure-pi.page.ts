import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Page } from '../core/page';

@Component({ selector: 'app-obscure-pi', imports: [RouterLink], templateUrl: '../../generated/pages/obscurepi.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class ObscurePiPage extends Page {}
