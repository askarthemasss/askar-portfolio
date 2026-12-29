/** Selected upstream contributions, linked to their authored PR, issue or official contributor record. */
export interface OpenSourceRepository {
  readonly project: string;
  readonly href: string;
  /** Locally hosted official project or organization icon; otherwise use GitHub. */
  readonly icon?: string;
}

export const OPEN_SOURCE_REPOSITORIES: readonly OpenSourceRepository[] = [
  // Verified merged authored contributions first.
  { project: 'Angular', href: 'https://github.com/angular/angular/pull/72729', icon: '/oss-icons/angular.png' },
  { project: 'Neo', href: 'https://neomjs.com/badges/askarthemasss-59427434/', icon: '/oss-icons/neo.png' },
  { project: 'Stoobly Agent', href: 'https://github.com/Stoobly/stoobly-agent/pull/1079', icon: '/oss-icons/stoobly.png' },
  { project: 'typescript-bridge', href: 'https://github.com/betterlib/typescript-bridge/pull/163', icon: '/oss-icons/typescript-bridge.png' },
  { project: 'StockLlama', href: 'https://github.com/fukubie/StockLlama/pull/411' },
  { project: 'Distill', href: 'https://github.com/modelpath-dev/Distill/pull/141' },
  { project: 'DevStarter', href: 'https://github.com/Marto69123/devstarter-check/pull/8' },
  { project: 'Tailwind RTL Lint', href: 'https://github.com/danielmadii/tailwind-rtl-lint/pull/22' },
  { project: 'Chunk Reload', href: 'https://github.com/jeeem/chunk-reload/pull/246' },
  { project: 'Oopsdex', href: 'https://github.com/ultradevx/oopsdex/pull/1289', icon: '/oss-icons/oopsdex.png' },
  { project: 'ErrLens', href: 'https://github.com/BeyteFlow/errlens/pull/105', icon: '/oss-icons/errlens.png' },
  // Other contributions and reported issues.
  { project: 'NG-ZORRO', href: 'https://github.com/NG-ZORRO/ng-zorro-antd/pull/10122', icon: '/oss-icons/ng-zorro.png' },
  { project: 'Spartan', href: 'https://github.com/spartan-ng/spartan/pull/1997', icon: '/oss-icons/spartan.png' },
  { project: 'Taiga UI', href: 'https://github.com/taiga-family/taiga-ui/pull/15701', icon: '/oss-icons/taiga-ui.png' },
  { project: 'ng-select', href: 'https://github.com/ng-select/ng-select/issues/2943', icon: '/oss-icons/ng-select.png' },
  { project: 'Marked', href: 'https://github.com/markedjs/marked/issues/4579', icon: '/oss-icons/marked.png' },
  { project: 'Apache Magpie', href: 'https://github.com/apache/magpie/issues/3479', icon: '/oss-icons/magpie.png' },
  { project: 'Octane', href: 'https://github.com/octanejs/octane/issues/3953', icon: '/oss-icons/octane.png' },
  { project: 'Datasette Dashboards', href: 'https://github.com/rclement/datasette-dashboards/pull/464' },
];
