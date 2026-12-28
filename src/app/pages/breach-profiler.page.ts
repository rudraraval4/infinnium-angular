import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Page } from '../core/page';

@Component({ selector: 'app-breach-profiler', imports: [RouterLink], templateUrl: '../../generated/pages/breachprofiler.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class BreachProfilerPage extends Page {}
