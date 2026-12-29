export type SectionId = 'about' | 'experience' | 'education' | 'skills' | 'projects' | 'contact';

export interface Link {
  label: string;
  url: string;
}

export interface Project {
  name: string;
  description: string;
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
  details: string[];
  stack?: SkillGroup[];
}
