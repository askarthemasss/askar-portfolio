import { Component } from '@angular/core';
import { focusJourneyTarget } from '../journey-navigation';

@Component({ selector: 'app-hero', templateUrl: './hero.html' })
export class Hero {
  protected readonly focusTarget = focusJourneyTarget;
}
