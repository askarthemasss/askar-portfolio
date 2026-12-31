/** Selected upstream contributions, linked to their authored PR. Merged first, official projects first. */
export interface OpenSourceRepository {
  readonly project: string;
  readonly href: string;
  readonly status: 'Merged' | 'Open';
  /** Locally hosted official project or organization icon; otherwise use GitHub. */
  readonly icon?: string;
}

export const OPEN_SOURCE_REPOSITORIES: readonly OpenSourceRepository[] = [
  // Verified merged authored contributions, official projects first.
  { project: 'Angular', href: 'https://github.com/angular/angular/pull/72729', status: 'Merged', icon: '/oss-icons/angular.png' },
  { project: 'NG-ZORRO', href: 'https://github.com/NG-ZORRO/ng-zorro-antd/pull/10126', status: 'Merged', icon: '/oss-icons/ng-zorro.png' },
  { project: 'ngx-formly', href: 'https://github.com/ngx-formly/ngx-formly/pull/4316', status: 'Merged' },
  { project: 'Neo', href: 'https://github.com/neomjs/neo/pull/25424', status: 'Merged', icon: '/oss-icons/neo.png' },
  { project: 'typescript-bridge', href: 'https://github.com/betterlib/typescript-bridge/pull/163', status: 'Merged', icon: '/oss-icons/typescript-bridge.png' },
  { project: 'Chunk Reload', href: 'https://github.com/jeeem/chunk-reload/pull/246', status: 'Merged' },
  { project: 'Distill', href: 'https://github.com/modelpath-dev/Distill/pull/141', status: 'Merged' },
  // Open contributions to official projects.
  { project: 'Spartan', href: 'https://github.com/spartan-ng/spartan/pull/1997', status: 'Open', icon: '/oss-icons/spartan.png' },
  { project: 'Taiga UI', href: 'https://github.com/taiga-family/taiga-ui/pull/15701', status: 'Open', icon: '/oss-icons/taiga-ui.png' },
];
