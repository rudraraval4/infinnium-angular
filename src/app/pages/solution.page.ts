import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Page } from '../core/page';
import { FlowGovernComponent, FlowRedactComponent, FlowSearchComponent } from '../shared/flow-sections';
import { Solution, dayLooks, products, solutions } from '../../generated/content';

/** One component for all ten solutions. The route says which one. */
@Component({ selector: 'app-solution', imports: [RouterLink, FlowRedactComponent, FlowGovernComponent, FlowSearchComponent], templateUrl: './solution.page.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class SolutionPage extends Page {
  readonly s: Solution = inject(ActivatedRoute).snapshot.data['solution'];
  private readonly index = solutions.indexOf(this.s);
  readonly next = solutions[(this.index + 1) % solutions.length];
  readonly product = products[this.s.product];
  readonly day = dayLooks.includes(this.s.look);
  readonly layout = ['rows', 'cards', 'cols'][this.index % 3];
  readonly still = `url(/assets/stills/${this.s.look}.webp)`;
}
