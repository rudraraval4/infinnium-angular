import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Page } from '../core/page';

@Component({ selector: 'app-solutions', imports: [RouterLink], templateUrl: '../../generated/pages/solutions.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class SolutionsPage extends Page {}
