import { Component } from '@angular/core';
import { PROFILE, SECTION_TITLES } from '../../data/portfolio.data';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
})

export class AboutComponent {
  readonly profile = PROFILE;
  readonly title = SECTION_TITLES.about;
}
