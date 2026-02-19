# Lake Tahoe Snow & Road Conditions App

## Overview
A comprehensive web application providing snow conditions, road status, and live camera feeds for the Lake Tahoe Basin. Built with React frontend, Express backend, and PostgreSQL database.

## Recent Changes
- 2026-02-19: Converted from frontend-only prototype to full-stack Express application
- 2026-02-19: Added PostgreSQL database for SMS subscription persistence
- 2026-02-19: Created API endpoints for snow conditions, road status, cameras, and GeoJSON route data
- 2026-02-19: Updated all frontend components to fetch data from API via React Query
- 2026-02-19: Added Palisades Tahoe external camera link

## Project Architecture
- **Frontend**: React + Vite + TailwindCSS + shadcn/ui
- **Backend**: Express.js with TypeScript
- **Database**: PostgreSQL with Drizzle ORM
- **Map**: MapLibre GL JS with CARTO basemap
- **State**: TanStack Query for server state management
- **Routing**: wouter

### Key Files
- `shared/schema.ts` - Database schema (sms_subscriptions) and shared TypeScript interfaces
- `server/routes.ts` - API routes (/api/conditions/snow, /api/conditions/roads, /api/cameras, /api/subscriptions)
- `server/storage.ts` - Database storage interface using Drizzle
- `server/db.ts` - Database connection pool
- `client/src/components/HeroMap.tsx` - 3D interactive map with route lines and camera markers
- `client/src/components/SnowElevation.tsx` - Elevation-specific snow data with North/South Lake tabs
- `client/src/components/RoadStatus.tsx` - Road conditions accordion with SMS subscription dialog
- `client/src/components/LiveCameras.tsx` - Traffic and summit camera feeds
- `client/src/lib/mockData.ts` - Legacy mock data file (no longer imported by components)

### Design
- Color palette: #1E88E5, #0D47A1, #E3F2FD, #FF6F00, #D32F2F, #388E3C
- Fonts: Inter (body), Roboto Mono (data/mono)
- Map: CARTO Voyager basemap with 3D pitch

## User Preferences
- Map-centric layout with mobile-responsive collapsible sections
- External links for camera sources (e.g., Palisades Tahoe webcams)
- Carson Pass marker positioned at eastern edge of lake
