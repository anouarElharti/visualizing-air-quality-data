# Air Quality Data Analysis Application

Full-stack web application for analyzing and visualizing air quality data from an Italian city monitoring station (March 2004 - February 2005).

## Features

- **Backend (NestJS)**
  - Data ingestion from CSV files
  - RESTful API for time series data
  - MySQL database integration
  - Parameter-based filtering
  - Date range queries

- **Frontend (React TypeScript)**
  - Interactive dashboard with charts
  - Parameter selection (CO, Benzene, NOx, etc.)
  - Date range filtering
  - Responsive design
  - Real-time data visualization

## Dataset Information

The dataset contains 9,358 hourly records with measurements including:
- CO (mg/m³) - Carbon monoxide concentration
- NMHC - Non-Methanic Hydrocarbons
- C6H6 (mg/m³) - Benzene concentration  
- NOx (ppb) - Total nitrogen oxides
- NO2 (ppb) - Nitrogen dioxide levels
- Temperature and humidity readings
- Various metal oxide sensor values

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

## Installation

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server (data will be automatically loaded from CSV/XLSX files):
```bash
npm run start:dev
```

The backend will run on http://localhost:3001

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on http://localhost:3000

## API Endpoints

### Data Ingestion
```
POST /air-quality/ingest
Body: { "filePath": "/path/to/AirQualityUCI.csv" or "/path/to/AirQualityUCI.xlsx" }
```

### Time Series Data
```
GET /air-quality/timeseries?parameter=co&startDate=2004-03-10&endDate=2004-04-10
```

### Parameter Data
```
GET /air-quality/parameter?parameter=c6h6
```

### Date Range Data
```
GET /air-quality/daterange?startDate=2004-03-10&endDate=2004-04-10
```

## Usage

1. Start both backend and frontend servers
2. **Data automatically loaded** - CSV/XLSX data is loaded on startup
3. **View Swagger API docs** at http://localhost:3001/api-docs
4. Access the application at http://localhost:3000
5. Use the dashboard to:
   - Select different pollutant parameters  
   - Filter data by date ranges
   - View interactive charts and tables
   - Export visualizations

## Data Ingestion

To ingest the provided dataset, send a POST request to the ingestion endpoint:

```bash
curl -X POST http://localhost:3001/air-quality/ingest \
  -H "Content-Type: application/json" \
  -d '{"filePath": "C:/path/to/AirQualityUCI.csv"}'
```

**Note:** Data is automatically loaded on server startup from the project root directory.

## Technology Stack

### Backend
- NestJS - Node.js framework  
- JSON Storage - Local file-based database
- XLSX - Excel file processing
- TypeScript - Programming language
- Swagger - API documentation

### Frontend  
- React 18 - UI framework
- TypeScript - Programming language
- Chart.js - Data visualization
- Axios - HTTP client
- Date-fns - Date utilities

## Project Structure

```
├── backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── entities/        # Database entities
│   │   ├── modules/         # Feature modules
│   │   │   └── air-quality/ # Air quality module
│   │   ├── app.module.ts    # Root module
│   │   └── main.ts          # Application entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript interfaces
│   │   ├── utils/           # Utility functions
│   │   ├── App.tsx          # Main component
│   │   └── index.tsx        # Application entry point
│   └── package.json
├── AirQualityUCI.csv        # Dataset file
└── README.md                # This file
```

## Available Parameters

- `co` - Carbon monoxide
- `nmhc` - Non-Methanic Hydrocarbons  
- `c6h6` - Benzene
- `nox` - Nitrogen oxides
- `no2` - Nitrogen dioxide
- `temperature` - Temperature
- `relativeHumidity` - Relative humidity
- `absoluteHumidity` - Absolute humidity

## Development Commands

### Backend
```bash
npm run start:dev    # Development server with hot reload
npm run build        # Build for production
npm run start:prod   # Start production server
```

### Frontend
```bash
npm start           # Development server
npm run build       # Build for production
npm test            # Run tests
```

## Data Notes

- Missing values are represented as -200 in the original dataset
- European decimal notation (comma separator) is automatically converted
- Date format: DD/MM/YYYY HH.MM.SS
- All timestamps are in local time (Italian timezone)
