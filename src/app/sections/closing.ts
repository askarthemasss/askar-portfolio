import { Component } from '@angular/core';
import { CLOSING_FLOAT_ITEMS, SOCIAL_LINKS } from '../portfolio-data';

@Component({ selector: 'app-closing', templateUrl: './closing.html' })
export class Closing {
  protected readonly floatItems = CLOSING_FLOAT_ITEMS;
  protected readonly socialLinks = SOCIAL_LINKS;
}
