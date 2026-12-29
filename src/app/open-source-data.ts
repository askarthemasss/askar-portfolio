/** Selected upstream contributions, linked to their authored PR, issue or official contributor record. */
export interface OpenSourceRepository {
  readonly project: string;
  readonly href: string;
}

export const OPEN_SOURCE_REPOSITORIES: readonly OpenSourceRepository[] = [
  // Verified merged authored contributions first.
  { project: 'Angular', href: 'https://github.com/angular/angular/pull/72729' },
  { project: 'Neo', href: 'https://neomjs.com/badges/askarthemasss-59427434/' },
  { project: 'Stoobly Agent', href: 'https://github.com/Stoobly/stoobly-agent/pull/1079' },
  { project: 'typescript-bridge', href: 'https://github.com/betterlib/typescript-bridge/pull/163' },
  { project: 'StockLlama', href: 'https://github.com/fukubie/StockLlama/pull/411' },
  { project: 'Distill', href: 'https://github.com/modelpath-dev/Distill/pull/141' },
  { project: 'DevStarter', href: 'https://github.com/Marto69123/devstarter-check/pull/8' },
  { project: 'Tailwind RTL Lint', href: 'https://github.com/danielmadii/tailwind-rtl-lint/pull/22' },
  { project: 'Chunk Reload', href: 'https://github.com/jeeem/chunk-reload/pull/246' },
  { project: 'Oopsdex', href: 'https://github.com/ultradevx/oopsdex/pull/1289' },
  // Other contributions and reported issues.
  { project: 'NG-ZORRO', href: 'https://github.com/NG-ZORRO/ng-zorro-antd/pull/10122' },
  { project: 'Spartan', href: 'https://github.com/spartan-ng/spartan/pull/1997' },
  { project: 'Taiga UI', href: 'https://github.com/taiga-family/taiga-ui/pull/15701' },
  { project: 'ng-select', href: 'https://github.com/ng-select/ng-select/issues/2943' },
  { project: 'Marked', href: 'https://github.com/markedjs/marked/issues/4579' },
  { project: 'Apache Magpie', href: 'https://github.com/apache/magpie/issues/3479' },
  { project: 'Octane', href: 'https://github.com/octanejs/octane/issues/3953' },
  { project: 'ErrLens', href: 'https://github.com/BeyteFlow/errlens/pull/105' },
  { project: 'Datasette Dashboards', href: 'https://github.com/rclement/datasette-dashboards/pull/464' },
];
