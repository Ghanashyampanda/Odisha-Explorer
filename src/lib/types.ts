export type AttractionType = 'temple' | 'waterfall' | 'safari' | 'cave' | 'food' | 'beach' | 'heritage' | 'wildlife' | 'shopping' | 'market' | 'local-spot';

export type Attraction = {
  id: string;
  name: string;
  type: AttractionType;
  location: { lat: number; lng: number; district: string };
  images: string[];
  short_desc: string;
  best_time: string;
  avg_stay_mins: number;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  local_story: string;
  impact: { households_supported: number };
  related_foods: Food['id'][];
  distance?: number;
  travelTime?: number;
};

export type Food = {
  id: string;
  name:string;
  origin: string;
  description: string;
  images: string[];
  recommended_stalls: string[];
  ingredients: string[];
  recipe: string;
};

export type Guide = {
  id: string;
  name: string;
  photoURL: string;
  bio: string;
  languages: string[];
  specialties: string[];
  rating: number;
};

export type User = {
  uid: string;
  name: string;
  email: string;
  photoURL: string;
  prefs: string[];
  visited: string[]; // array of attractionIds
  badges: string[]; // array of badgeIds
  savedItineraries: string[]; // array of itineraryIds
};

export type Itinerary = {
  id: string;
  name: string;
  days: {
    day: number;
    theme: string;
    activities: {
      time: string;
      description: string;
      attractionId?: string;
    }[];
  }[];
  createdBy: string; // userId
};

export type Event = {
  id: string;
  title: string;
  dateStart: string; // ISO string
  dateEnd: string; // ISO string
  location: string;
  description: string;
  image: string;
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  type: AttractionType;
};

export type Culture = {
  id: string;
  name: string;
  description: string;
  relatedLinks: {
    label: string;
    url: string;
  }[];
  famousFigure?: string;
  famousFigureLink?: string;
}
