import { Component } from '@angular/core';
import { EDUCATION, SECTION_TITLES } from '../../data/portfolio.data';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
})

export class EducationComponent {
  readonly entries = EDUCATION;
  readonly title = SECTION_TITLES.education;
}
