export interface Section {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  route: string;
  itemCount?: number;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  description?: string;
  cover?: string;
  totalTracks: number;
  duration: number;
  category: string;
}

export interface Sheikh {
  id: string;
  name: string;
  bio?: string;
  photo?: string;
  booksCount: number;
}

export interface Topic {
  id: string;
  title: string;
  description?: string;
  tracksCount: number;
  duration: number;
  category: string;
}

export interface Research {
  id: string;
  title: string;
  researcher: string;
  description?: string;
  topics: Topic[];
  totalDuration: number;
}