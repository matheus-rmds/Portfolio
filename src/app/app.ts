import { Component } from '@angular/core';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { EducationComponent } from './components/education/education.component';
import { HighlightsComponent } from './components/highlights/highlights.component';
import { HeaderComponent } from './components/header/header.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { SkillsComponent } from './components/skills/skills.component';
import { SECTIONS } from './data/portfolio.data';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, AboutComponent, HighlightsComponent, ExperienceComponent, EducationComponent, SkillsComponent, ProjectsComponent, ContactComponent],
  templateUrl: './app.html',
})
export class App {
  readonly sections = SECTIONS;
}
