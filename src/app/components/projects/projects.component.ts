import { Component } from '@angular/core';
import { PROJECTS, SECTION_TITLES } from '../../data/portfolio.data';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
})

export class ProjectsComponent {
  readonly projects = PROJECTS.filter((project) => !project.featured);
  readonly title = SECTION_TITLES.projects;
}
