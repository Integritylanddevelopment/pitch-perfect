# Overview

This is a **TechVenture AI Pitch Deck** application - an interactive presentation platform that combines a React frontend with an Express.js backend to deliver an AI-powered investor presentation experience. The application features a structured 8-slide pitch deck with integrated ROI calculation tools and AI-powered Q&A capabilities for investor interactions.

The project serves as a comprehensive investment presentation for TechVenture AI, targeting the AI automation solutions market with features designed to engage potential investors through interactive elements and data-driven insights.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system and CSS variables
- **State Management**: React Query (TanStack Query) for server state and custom hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Component Structure**: Modular component architecture with reusable UI components

## Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules configuration
- **API Design**: RESTful endpoints for session management, ROI calculations, and AI interactions
- **Storage Layer**: Pluggable storage interface with in-memory implementation (designed for database integration)
- **Build Process**: ESBuild for production bundling with Vite for development

## Data Storage Solutions
- **ORM**: Drizzle ORM configured for PostgreSQL with schema-first approach
- **Database**: PostgreSQL (Neon Database) with connection pooling
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Session Storage**: PostgreSQL session store with connect-pg-simple

## Database Schema Design
- **Users**: Basic user authentication and identification
- **Pitch Deck Sessions**: User session tracking with slide progress and calculator data
- **ROI Calculations**: Investment calculation history with detailed metrics
- **Chat Messages**: AI conversation history linked to sessions and slide context

## Authentication and Authorization
- **Session Management**: Server-side sessions stored in PostgreSQL
- **User System**: Basic username/password authentication structure
- **API Security**: Session-based authentication for protected endpoints

# External Dependencies

## Core Dependencies
- **@neondatabase/serverless**: Neon Database PostgreSQL driver for serverless environments
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-zod**: Schema validation integration with Zod

## UI and Frontend Libraries
- **@radix-ui/***: Comprehensive set of accessible UI primitives (accordion, dialog, dropdown, etc.)
- **@tanstack/react-query**: Server state management and caching
- **class-variance-authority**: Type-safe component variants
- **tailwindcss**: Utility-first CSS framework
- **react-hook-form**: Form state management with validation

## AI and External Services
- **OpenAI API**: AI-powered question answering and contextual suggestions
- **Service Integration**: Configured for investor Q&A and presentation assistance

## Development Tools
- **Vite**: Development server and build tool with React plugin
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Production bundling for server code
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

## Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional CSS class composition
- **wouter**: Minimal client-side routing
- **connect-pg-simple**: PostgreSQL session store adapter