import { Component } from '@angular/core';
import { CONTACT_LINKS, SECTION_TITLES } from '../../data/portfolio.data';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
})

export class ContactComponent {
  readonly links = CONTACT_LINKS;
  readonly title = SECTION_TITLES.contact;
}
