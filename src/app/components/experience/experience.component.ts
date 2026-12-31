import { Component } from '@angular/core';
import { EXPERIENCES, SECTION_TITLES } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
})

export class ExperienceComponent {
  readonly entries = EXPERIENCES;
  readonly title = SECTION_TITLES.experience;
}
