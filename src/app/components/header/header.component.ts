import { Component, signal } from '@angular/core';
import { PROFILE, SECTIONS, SECTION_TITLES } from '../../data/portfolio.data';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  readonly profile = PROFILE;
  readonly sections = SECTIONS;
  readonly titles = SECTION_TITLES;
  readonly firstName = "Matheus Rocha"
  readonly avatarUrl = "https://github.com/matheus-rmds.png";
  readonly isDark = signal(document.documentElement.dataset['bsTheme'] !== 'light');
  readonly isMenuOpen = signal(false);

  toggleTheme(): void {
    this.isDark.update((value) => !value);
    const theme = this.isDark() ? 'dark' : 'light';
    document.documentElement.dataset['bsTheme'] = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch {
      
    }
  }
}
