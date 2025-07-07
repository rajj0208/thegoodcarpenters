# replit.md

## Overview

This is a full-stack web application for "The Good Carpenters" - an interior design company. The application features a modern, responsive website built with React and TypeScript on the frontend, Express.js on the backend, and uses Drizzle ORM with PostgreSQL for data management. The application includes a portfolio showcase, service information, and a consultation booking system.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing
- **Animations**: Framer Motion for smooth transitions and interactions
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API endpoints
- **Database**: PostgreSQL with Drizzle ORM
- **Validation**: Zod for request validation
- **Session Management**: Express sessions with PostgreSQL store

### Development Environment
- **Package Manager**: npm with lockfile version 3
- **TypeScript**: Strict mode enabled with ESNext modules
- **Development Server**: Vite dev server with HMR
- **Build Process**: Vite for frontend, esbuild for backend

## Key Components

### Database Schema
- **Users**: Basic user management with username/password
- **Consultations**: Customer consultation booking system with contact info, project type, and requirements
- **Projects**: Portfolio showcase with project details, images, and categories

### API Endpoints
- `GET /api/projects` - Retrieve all portfolio projects
- `POST /api/consultations` - Create new consultation booking
- `GET /api/consultations` - Retrieve all consultation bookings

### UI Components
- **Navigation**: Responsive navigation with mobile menu
- **Hero Section**: Landing page with company branding
- **Portfolio**: Filterable project showcase
- **Services**: Company offerings and guarantees
- **Process**: Step-by-step workflow explanation
- **Consultation Form**: Customer inquiry form with validation

## Data Flow

1. **Project Display**: Frontend fetches projects from `/api/projects` and displays them in a filterable portfolio grid
2. **Consultation Booking**: Users fill out consultation form → Frontend validates with Zod → POST to `/api/consultations` → Backend validates and stores in database
3. **Real-time Updates**: TanStack Query manages cache invalidation and refetching

## External Dependencies

### Frontend Dependencies
- **UI Framework**: React with comprehensive Radix UI components
- **Styling**: Tailwind CSS with custom design tokens
- **Forms**: React Hook Form with Zod validation
- **Animations**: Framer Motion for micro-interactions
- **Icons**: Lucide React for consistent iconography

### Backend Dependencies
- **Database**: Neon serverless PostgreSQL
- **ORM**: Drizzle ORM with PostgreSQL adapter
- **Validation**: Zod schema validation
- **Session Store**: PostgreSQL-backed session storage

### Development Dependencies
- **Build Tools**: Vite, esbuild
- **TypeScript**: Full type safety across the stack
- **Replit Integration**: Vite plugin for development environment

## Deployment Strategy

### Production Build
- **Frontend**: Vite builds static assets to `dist/public`
- **Backend**: esbuild bundles server code to `dist/index.js`
- **Database**: Drizzle migrations in `migrations/` directory

### Environment Configuration
- **Database**: Requires `DATABASE_URL` environment variable
- **Sessions**: PostgreSQL-backed session store
- **Static Assets**: Served from Express in production

### Development vs Production
- **Development**: Vite dev server with HMR and middleware integration
- **Production**: Express serves static files and API routes

## Changelog

```
Changelog:
- July 07, 2025. Initial setup
- July 07, 2025. Enhanced UI with improved styling, animations, and visual effects:
  * Fixed button styling issues (transparent background for outline buttons)
  * Redesigned process section with modern card grid layout
  * Added floating decorative elements and subtle animations
  * Enhanced hover effects with smooth transitions
  * Added loading spinners and improved form interactions
  * Fixed TypeScript type safety issues in storage layer
  * Improved CSS import order to resolve build warnings
  * Added parallax and motion effects throughout the site
```

## User Preferences

```
Preferred communication style: Simple, everyday language.
```