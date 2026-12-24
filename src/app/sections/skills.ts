import { Component } from '@angular/core';
import { ICON_GROUPS, SKILL_COLUMNS } from '../portfolio-data';

@Component({ selector: 'app-skills', templateUrl: './skills.html' })
export class Skills {
  protected readonly columns = SKILL_COLUMNS;
  protected readonly iconGroups = ICON_GROUPS;
}
