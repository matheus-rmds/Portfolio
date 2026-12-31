export type SectionId = 'about' | 'highlights' | 'experience' | 'education' | 'skills' | 'projects' | 'contact';

export interface Link {
  label: string;
  url: string;
}

export interface Project {
  name: string;
  description: string;
  image?: string;
  featured?: boolean;
  technologies: string[];
  links: Link[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface TimelineEntry {
  title: string;
  organization: string;
  location?: string;
  period: string;
  logo?: string;
  details: string[];
  stack?: SkillGroup[];
}
