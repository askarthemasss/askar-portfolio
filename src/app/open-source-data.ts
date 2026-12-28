/** Curated public upstream contributions; statuses verified on 29 Dec 2026. */
export interface OpenSourceContribution {
  readonly project: string;
  readonly title: string;
  readonly href: string;
  readonly status: 'Merged PR' | 'Report resolved' | 'Submitted PR' | 'Bug report';
  readonly resolution?: { readonly href: string; readonly label: string };
}

export const OPEN_SOURCE_CONTRIBUTIONS: readonly OpenSourceContribution[] = [
  {
    project: 'Stoobly Agent',
    title: 'Regression coverage for settings-file retry and rewind behavior',
    href: 'https://github.com/Stoobly/stoobly-agent/pull/1079',
    status: 'Merged PR',
  },
  {
    project: 'typescript-bridge',
    title: 'Export the list of capability features',
    href: 'https://github.com/betterlib/typescript-bridge/pull/163',
    status: 'Merged PR',
  },
  {
    project: 'StockLlama',
    title: 'Prevent the saved-theme flash before the first paint',
    href: 'https://github.com/fukubie/StockLlama/pull/411',
    status: 'Merged PR',
  },
  {
    project: 'chunk-reload',
    title: 'Add an Angular integration guide',
    href: 'https://github.com/jeeem/chunk-reload/pull/246',
    status: 'Merged PR',
  },
  {
    project: 'Marked',
    title: 'Report HTTP-error handling in the async link-check example',
    href: 'https://github.com/markedjs/marked/issues/4579',
    status: 'Report resolved',
    resolution: { href: 'https://github.com/markedjs/marked/pull/4580', label: 'Upstream fix' },
  },
  {
    project: 'ng-select',
    title: 'Report lost Angular event bindings during option highlighting',
    href: 'https://github.com/ng-select/ng-select/issues/2943',
    status: 'Report resolved',
    resolution: { href: 'https://github.com/ng-select/ng-select/pull/2944', label: 'Upstream fix' },
  },
  {
    project: 'Angular',
    title: 'Make the input and output binding test example runnable',
    href: 'https://github.com/angular/angular/pull/72729',
    status: 'Submitted PR',
  },
  {
    project: 'Spartan',
    title: 'Keep a checkbox or switch and its form control in sync',
    href: 'https://github.com/spartan-ng/spartan/pull/1997',
    status: 'Submitted PR',
  },
  {
    project: 'ErrLens',
    title: 'Preserve UTF-8 stack paths across stream chunk boundaries',
    href: 'https://github.com/BeyteFlow/errlens/pull/105',
    status: 'Submitted PR',
  },
  {
    project: 'Datasette Dashboards',
    title: 'Support multiline optional SQL filters',
    href: 'https://github.com/rclement/datasette-dashboards/pull/464',
    status: 'Submitted PR',
  },
  {
    project: 'Aiogoogle',
    title: 'Reproduce incorrect signed and unsigned integer boundaries',
    href: 'https://github.com/omarryhan/aiogoogle/issues/179',
    status: 'Bug report',
  },
  {
    project: 'dotenv-diff',
    title: 'Clarify default exclusion keys in the public API docs',
    href: 'https://github.com/Chrilleweb/dotenv-diff/pull/699',
    status: 'Submitted PR',
  },
];
