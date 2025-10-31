
export enum UserRole {
  Citizen = 'Citizen',
  Collector = 'Collector',
  Recycler = 'Recycler',
  Admin = 'Admin',
}

export enum WasteCategory {
  Wet = 'Wet',
  Dry = 'Dry',
  EWaste = 'E-Waste',
  Hazardous = 'Hazardous',
}

export interface SegregationInfo {
  itemName: string;
  category: WasteCategory;
  instructions: string;
  binColor: 'Green' | 'Blue' | 'Black' | 'Red';
  notes?: string;
}

export interface Complaint {
  id: string;
  location: { lat: number; lng: number; name: string };
  description: string;
  status: 'Pending' | 'Resolved';
  timestamp: string;
}

export interface RouteStop {
  lat: number;
  lng: number;
}

export interface LeaderboardUser {
    id: string;
    name: string;
    points: number;
    isCurrentUser?: boolean;
}

export interface Badge {
    name: string;
    description: string;
    icon: React.FC<React.SVGProps<SVGSVGElement>>;
    pointsRequired: number;
}