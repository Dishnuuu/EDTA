export interface Project {
  title: string;
  description: string;
  link?: string;
}

export interface Member {
  id: string;
  name: string;
  dob: string; // Changed from age to dob (YYYY-MM-DD)
  role: string;
  about: string;
  image: string;
  instagram: string;
  projects?: Project[];
  password?: string;
}

export type ViewState = 'HOME' | 'TEAM' | 'PROFILE';