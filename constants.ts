
import { Complaint, RouteStop, LeaderboardUser, Badge } from './types';
import { SeedlingIcon } from './components/icons/SeedlingIcon';
import { LeafIcon } from './components/icons/LeafIcon';
import { TreeIcon } from './components/icons/TreeIcon';


export const DUMMY_ROUTE: RouteStop[] = [
  { lat: 28.6139, lng: 77.2090 }, // India Gate
  { lat: 28.6562, lng: 77.2410 }, // Red Fort
  { lat: 28.5245, lng: 77.1855 }, // Qutub Minar
  { lat: 28.6129, lng: 77.2295 }, // Connaught Place
  { lat: 28.5921, lng: 77.2503 }, // Humayun's Tomb
];

export const DUMMY_COMPLAINTS: Complaint[] = [
  {
    id: 'C001',
    location: { lat: 28.6150, lng: 77.2100, name: 'Janpath Market' },
    description: 'Community bin overflowing since yesterday.',
    status: 'Pending',
    timestamp: '2024-07-28T09:15:00Z'
  },
  {
    id: 'C002',
    location: { lat: 28.6500, lng: 77.2420, name: 'Near Chandni Chowk Metro' },
    description: 'Large garbage pile on the street corner.',
    status: 'Pending',
    timestamp: '2024-07-28T10:30:00Z'
  },
  {
    id: 'C003',
    location: { lat: 28.5275, lng: 77.1865, name: 'Saket Residential Area' },
    description: 'Missed collection for Block C.',
    status: 'Resolved',
    timestamp: '2024-07-27T14:00:00Z'
  },
];

export const ADMIN_KPI_DATA = {
  wasteDiversionRate: 62,
  complaintResolutionTime: 4.5, // hours
  activeComplaints: DUMMY_COMPLAINTS.filter(c => c.status === 'Pending').length,
};

export const RECYCLER_DATA = {
    swachhCredits: 12540,
    recentTransactions: [
        { id: 'T01', type: 'Plastic Bottles', credits: 150, date: '2024-07-28' },
        { id: 'T02', type: 'Cardboard', credits: 220, date: '2024-07-28' },
        { id: 'T03', type: 'E-Waste', credits: 500, date: '2024-07-27' },
    ]
};

export const DIVERSION_TREND_DATA = [
  { name: 'Jan', rate: 45 },
  { name: 'Feb', rate: 48 },
  { name: 'Mar', rate: 50 },
  { name: 'Apr', rate: 55 },
  { name: 'May', rate: 58 },
  { name: 'Jun', rate: 62 },
];

export const BADGES: Badge[] = [
    { name: 'Recycling Rookie', description: 'Awarded for starting your journey.', icon: SeedlingIcon, pointsRequired: 10 },
    { name: 'Segregation Star', description: 'You are consistently sorting your waste.', icon: LeafIcon, pointsRequired: 100 },
    { name: 'Eco-Champion', description: 'A true hero for the environment.', icon: TreeIcon, pointsRequired: 500 },
];

export const LEADERBOARD_DATA: LeaderboardUser[] = [
    { id: 'U001', name: 'Aarav S.', points: 1250 },
    { id: 'U002', name: 'Priya K.', points: 980 },
    { id: 'U003', name: 'Rohan M.', points: 720 },
    { id: 'U004', name: 'You', points: 150, isCurrentUser: true },
    { id: 'U005', name: 'Sana P.', points: 120 },
    { id: 'U006', name: 'Vikram B.', points: 90 },
];