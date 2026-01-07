
export interface Milestone {
  id: string;
  title: string;
  date: string;
  description: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  progress: number;
}

export interface DocumentFile {
  id: string;
  name: string;
  type: string;
  size: string;
  url: string;
  category: 'Brochure' | 'Map' | 'Policy' | 'Report';
}

export interface Announcement {
  id: string;
  text: string;
  date: string;
}

export interface Officer {
  name: string;
  position: string;
  image: string;
  message?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  image: string;
}
