export interface ElevationData {
  elevation: number;
  condition: 'Rain' | 'Mixed' | 'Snow' | 'Heavy Snow' | 'Blizzard';
  tempF: number;
  newSnowInches: number;
  baseDepthInches: number;
}

export interface RegionElevationData {
  region: 'North Lake' | 'South Lake';
  bands: ElevationData[];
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

export const REGIONAL_ELEVATION_DATA: RegionElevationData[] = [
  {
    region: 'North Lake',
    bands: [
      { elevation: 5000, condition: 'Rain', tempF: 37, newSnowInches: 0, baseDepthInches: 0 },
      { elevation: 6000, condition: 'Mixed', tempF: 33, newSnowInches: 1, baseDepthInches: 12 },
      { elevation: 7000, condition: 'Heavy Snow', tempF: 29, newSnowInches: 10, baseDepthInches: 54 },
      { elevation: 8000, condition: 'Blizzard', tempF: 23, newSnowInches: 18, baseDepthInches: 98 },
    ]
  },
  {
    region: 'South Lake',
    bands: [
      { elevation: 5000, condition: 'Rain', tempF: 35, newSnowInches: 0, baseDepthInches: 2 },
      { elevation: 6000, condition: 'Snow', tempF: 31, newSnowInches: 4, baseDepthInches: 24 },
      { elevation: 7000, condition: 'Heavy Snow', tempF: 27, newSnowInches: 16, baseDepthInches: 72 },
      { elevation: 8000, condition: 'Blizzard', tempF: 21, newSnowInches: 28, baseDepthInches: 126 },
    ]
  }
];

// Keep for backwards compatibility if needed, or remove later
export const ELEVATION_BANDS = REGIONAL_ELEVATION_DATA[0].bands;

export interface CameraData {
  id: string;
  name: string;
  location: string;
  imageUrl: string;
  videoUrl?: string; // Added for live video feeds
  sourceUrl?: string; // Added for external links
  type: 'traffic' | 'summit';
  elevation?: number;
  lastUpdated: string;
  coordinates: [number, number];
}

export const CAMERAS: CameraData[] = [
  {
    id: 'cam-i80-donner',
    name: 'I-80 Donner Summit',
    location: 'Castle Peak',
    imageUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/i80donnersummit/i80donnersummit.jpg',
    videoUrl: 'https://cdn.pixabay.com/video/2019/12/12/30206-380182604_tiny.mp4', // Simulated live traffic cam
    type: 'traffic',
    elevation: 7220,
    lastUpdated: 'Live',
    coordinates: [-120.3204, 39.3175]
  },
  {
    id: 'cam-us50-echo',
    name: 'US-50 Echo Summit',
    location: 'Echo Summit',
    imageUrl: 'https://cwwp2.dot.ca.gov/data/d3/cctv/image/us50echosummit/us50echosummit.jpg',
    type: 'traffic',
    elevation: 7382,
    lastUpdated: 'Live',
    coordinates: [-120.0335, 38.8157]
  },
  {
    id: 'cam-palisades-base',
    name: 'Palisades Base',
    location: 'Olympic Valley',
    imageUrl: 'https://storage.googleapis.com/squaw-valley/cams/funitel-base.jpg',
    videoUrl: 'https://cdn.pixabay.com/video/2020/11/03/54124-477042531_tiny.mp4', // Simulated live snow cam
    sourceUrl: 'https://www.palisadestahoe.com/mountain-information/webcams',
    type: 'summit',
    elevation: 6200,
    lastUpdated: 'Live',
    coordinates: [-120.2366, 39.1969]
  },
  {
    id: 'cam-heavenly-base',
    name: 'Heavenly Village Gondola',
    location: 'South Lake Tahoe',
    imageUrl: 'https://www.skiheavenly.com/-/aemasset/sitecore/skiheavenly/webcams/gondola-base.jpg',
    type: 'summit',
    elevation: 6255,
    lastUpdated: 'Live',
    coordinates: [-119.9419, 38.9566]
  },
  {
    id: 'cam-heavenly-mid',
    name: 'Observation Deck',
    location: 'Heavenly Mountain',
    imageUrl: 'https://www.skiheavenly.com/-/aemasset/sitecore/skiheavenly/webcams/observation-deck.jpg',
    videoUrl: 'https://cdn.pixabay.com/video/2024/01/16/196996-903126781_tiny.mp4', // Simulated live mountain view
    type: 'summit',
    elevation: 9123,
    lastUpdated: 'Live',
    coordinates: [-119.9328, 38.9221]
  },
  {
    id: 'cam-heavenly-tamarack',
    name: 'Tamarack Lodge',
    location: 'Heavenly Mountain',
    imageUrl: 'https://www.skiheavenly.com/-/aemasset/sitecore/skiheavenly/webcams/tamarack.jpg',
    type: 'summit',
    elevation: 9150,
    lastUpdated: '2 mins ago',
    coordinates: [-119.9234, 38.9298]
  }
];

export const ROUTE_LINES = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { id: 'i80', status: 'Chains Required', traffic: 'heavy' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-120.95, 39.1], // Colfax area
          [-120.8, 39.2],
          [-120.6, 39.3],
          [-120.4, 39.32],
          [-120.3204, 39.3175], // Donner Summit
          [-120.18, 39.32]  // Truckee
        ]
      }
    },
    {
      type: 'Feature',
      properties: { id: 'us50', status: 'Closed', traffic: 'blocked' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [-120.8, 38.72], // Placerville
          [-120.5, 38.76],
          [-120.3, 38.8],
          [-120.0335, 38.8157], // Echo Summit
          [-119.98, 38.88] // South Lake Tahoe
        ]
      }
    }
  ]
};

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
    coordinates: [-119.85, 39.11], // Moved towards eastern edge
  },
];
