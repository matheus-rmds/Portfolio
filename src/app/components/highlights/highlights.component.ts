import { Component } from '@angular/core';
import { PROJECTS, SECTION_TITLES } from '../../data/portfolio.data';

@Component({
  selector: 'app-highlights',
  templateUrl: './highlights.component.html',
})

export class HighlightsComponent {
  readonly projects = PROJECTS.filter((project) => project.featured);
  readonly title = SECTION_TITLES.highlights;
}
