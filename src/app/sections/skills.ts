import { Component } from '@angular/core';
import { SKILL_COLUMNS } from '../portfolio-data';

@Component({ selector: 'app-skills', templateUrl: './skills.html' })
export class Skills {
  protected readonly columns = SKILL_COLUMNS;
}
