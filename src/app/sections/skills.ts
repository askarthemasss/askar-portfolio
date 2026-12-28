import { Component } from '@angular/core';
import { SKILL_GROUPS, SKILL_ICONS } from '../portfolio-data';

@Component({ selector: 'app-skills', templateUrl: './skills.html' })
export class Skills {
  protected readonly groups = SKILL_GROUPS;
  protected readonly icons = SKILL_ICONS;
}
