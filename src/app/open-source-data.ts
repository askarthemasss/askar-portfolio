/** Selected upstream repositories with verified contributions. */
export interface OpenSourceRepository {
  readonly project: string;
  readonly href: string;
}

export const OPEN_SOURCE_REPOSITORIES: readonly OpenSourceRepository[] = [
  { project: 'Angular', href: 'https://github.com/angular/angular' },
  { project: 'NG-ZORRO', href: 'https://github.com/NG-ZORRO/ng-zorro-antd' },
  { project: 'Spartan', href: 'https://github.com/spartan-ng/spartan' },
  { project: 'Taiga UI', href: 'https://github.com/taiga-family/taiga-ui' },
  { project: 'ng-select', href: 'https://github.com/ng-select/ng-select' },
  { project: 'Marked', href: 'https://github.com/markedjs/marked' },
  { project: 'Apache Magpie', href: 'https://github.com/apache/magpie' },
  { project: 'Neo', href: 'https://github.com/neomjs/neo' },
  { project: 'Stoobly Agent', href: 'https://github.com/Stoobly/stoobly-agent' },
  { project: 'typescript-bridge', href: 'https://github.com/betterlib/typescript-bridge' },
  { project: 'StockLlama', href: 'https://github.com/fukubie/StockLlama' },
  { project: 'Distill', href: 'https://github.com/modelpath-dev/Distill' },
  { project: 'Tailwind RTL Lint', href: 'https://github.com/danielmadii/tailwind-rtl-lint' },
  { project: 'Octane', href: 'https://github.com/octanejs/octane' },
  { project: 'ErrLens', href: 'https://github.com/BeyteFlow/errlens' },
  { project: 'Datasette Dashboards', href: 'https://github.com/rclement/datasette-dashboards' },
];
