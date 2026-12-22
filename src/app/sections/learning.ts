import { Component } from '@angular/core';
import { LEARNING_COLUMNS } from '../portfolio-data';

@Component({ selector: 'app-learning', templateUrl: './learning.html' })
export class Learning {
  protected readonly columns = LEARNING_COLUMNS;
}
