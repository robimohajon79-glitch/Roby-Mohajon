
export interface Publication {
  id: string;
  title: string;
  venue: string;
  year: string;
  abstract: string;
  doi: string;
  keywords: string[];
  type: 'Journal' | 'Conference' | 'Project';
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  gpa?: string;
  thesis?: string;
  description?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  icon: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  featured?: boolean;
  additionalImages?: string[];
}
