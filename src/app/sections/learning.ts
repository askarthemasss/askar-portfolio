import { Component } from '@angular/core';
import { OPEN_SOURCE_REPOSITORIES } from '../open-source-data';

@Component({ selector: 'app-learning', templateUrl: './learning.html' })
export class Learning {
  protected readonly repositories = OPEN_SOURCE_REPOSITORIES;
}
