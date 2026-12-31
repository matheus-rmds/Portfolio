import { Component } from '@angular/core';
import { SECTION_TITLES, SKILL_GROUPS } from '../../data/portfolio.data';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
})

export class SkillsComponent {
  readonly groups = SKILL_GROUPS;
  readonly title = SECTION_TITLES.skills;
}
