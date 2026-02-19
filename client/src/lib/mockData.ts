export interface ElevationData {
  elevation: number;
  condition: 'Rain' | 'Mixed' | 'Snow' | 'Heavy Snow' | 'Blizzard';
  tempF: number;
  newSnowInches: number;
  baseDepthInches: number;
}

export interface RouteData {
  id: string;
  name: string;
  highway: string;
  status: 'Open' | 'Chains Required' | 'Closed';
  description: string;
  driveTimeMins: number; // from Sacramento/SF area baseline
  lastUpdated: string;
  coordinates: [number, number]; // [longitude, latitude]
  alert?: {
    type: 'warning' | 'info' | 'critical';
    message: string;
  };
}

export const ELEVATION_BANDS: ElevationData[] = [
  { elevation: 5000, condition: 'Rain', tempF: 36, newSnowInches: 0, baseDepthInches: 0 },
  { elevation: 6000, condition: 'Mixed', tempF: 32, newSnowInches: 2, baseDepthInches: 18 },
  { elevation: 7000, condition: 'Heavy Snow', tempF: 28, newSnowInches: 14, baseDepthInches: 64 },
  { elevation: 8000, condition: 'Blizzard', tempF: 22, newSnowInches: 24, baseDepthInches: 112 },
];

export const ROUTES: RouteData[] = [
  {
    id: 'i80',
    name: 'Donner Pass',
    highway: 'I-80',
    status: 'Chains Required',
    description: 'R2 Chain Control from Nyack to Truckee. Trucks minimum maximum. Expect 2+ hour delays.',
    driveTimeMins: 210,
    lastUpdated: '10 mins ago',
    coordinates: [-120.3204, 39.3175], // Donner Summit
    alert: {
      type: 'warning',
      message: 'High wind advisory in effect until 8:00 PM.'
    }
  },
  {
    id: 'us50',
    name: 'Echo Summit',
    highway: 'US-50',
    status: 'Closed',
    description: 'Closed from Twin Bridges to Meyers due to avalanche control. Estimated opening: 4:00 PM.',
    driveTimeMins: 999,
    lastUpdated: 'Just now',
    coordinates: [-120.0335, 38.8157], // Echo Summit
    alert: {
      type: 'critical',
      message: 'Active avalanche control in progress. Do not attempt travel.'
    }
  },
  {
    id: 'ca89',
    name: 'Emerald Bay',
    highway: 'CA-89',
    status: 'Closed',
    description: 'Closed around Emerald Bay due to heavy snow and rockfall risk.',
    driveTimeMins: 999,
    lastUpdated: '1 hour ago',
    coordinates: [-120.0932, 38.9546], // Emerald Bay
  },
  {
    id: 'ca88',
    name: 'Carson Pass',
    highway: 'CA-88',
    status: 'Open',
    description: 'R1 Chain Control at Dew Drop. High winds expected later this evening.',
    driveTimeMins: 185,
    lastUpdated: '30 mins ago',
    coordinates: [-119.9882, 38.6932], // Carson Pass
  },
];
