import { Component } from '@angular/core';
import { OPEN_SOURCE_CONTRIBUTIONS } from '../open-source-data';

@Component({ selector: 'app-learning', templateUrl: './learning.html' })
export class Learning {
  protected readonly contributions = OPEN_SOURCE_CONTRIBUTIONS;
}
