export interface User {
  id: string;
  email: string;
  role: 'fencer' | 'organizer' | 'admin';
}

export interface Category {
  id: string;
  weapon: 'foil' | 'epee' | 'sabre';
  ageGroup: string;
  capacity: number;
  tournamentId: string;
}

export interface Tournament {
  id: string;
  name: string;
  startDate: string;
  location: string;
  status: 'draft' | 'published' | 'closed';
  categories?: Category[];
}

export interface Order {
  id: string;
  status: 'pending' | 'paid' | 'failed';
  total: string;
  createdAt: string;
}