import { Component } from '@angular/core';

/** The three step-by-step sections. js/flow.js in the demo drives them. */
@Component({ selector: 'app-flow-redact', templateUrl: '../../generated/pages/flow-automated-redaction.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class FlowRedactComponent {}

@Component({ selector: 'app-flow-govern', templateUrl: '../../generated/pages/flow-unified-information-governance.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class FlowGovernComponent {}

@Component({ selector: 'app-flow-search', templateUrl: '../../generated/pages/flow-ediscovery.html', host: { style: 'display: contents' }, preserveWhitespaces: true })
export class FlowSearchComponent {}
