# Overview

FinCalc is a comprehensive financial calculator web application designed for the Indian market. The application provides free EMI (Equated Monthly Installment) calculators for various loan types and SIP (Systematic Investment Plan) calculators for mutual fund investments. Built as a full-stack application, it offers users precise financial calculations with detailed breakdowns, helping them make informed decisions about loans and investments.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built using **React 18** with **TypeScript** and employs a modern component-based architecture. Key architectural decisions include:

- **Component Library**: Utilizes Shadcn/ui components built on Radix UI primitives for consistent, accessible UI elements
- **Styling**: TailwindCSS with custom design tokens and CSS variables for theming support (light/dark modes)
- **Routing**: Wouter for lightweight client-side routing with pages for EMI calculator, SIP calculator, specific loan types, and blog content
- **State Management**: React Query (TanStack Query) for server state management and caching, with local state handled by React hooks
- **Form Handling**: React Hook Form with Zod validation schemas for type-safe form processing
- **Charts**: Chart.js integration for visualizing SIP investment growth and loan breakdowns

## Backend Architecture
The backend follows an **Express.js** REST API architecture with the following design patterns:

- **Server Framework**: Express.js with TypeScript for type safety
- **Development Setup**: Hot-reload development environment with Vite integration for seamless full-stack development
- **Storage Layer**: Abstracted storage interface allowing for pluggable storage implementations (currently in-memory, designed for easy database integration)
- **Error Handling**: Centralized error handling middleware with structured error responses
- **Logging**: Custom logging system with request/response tracking for API endpoints

## Data Storage Solutions
The application uses a flexible storage architecture:

- **Current Implementation**: In-memory storage for development with a clean interface pattern
- **Database Ready**: Configured for PostgreSQL with Drizzle ORM as the query builder
- **Schema Management**: Shared TypeScript schemas between client and server using Zod for validation
- **Migration Support**: Drizzle Kit configuration for database migrations and schema evolution

## Build and Deployment Architecture
The application uses a modern build pipeline:

- **Frontend Build**: Vite for fast development and optimized production builds
- **Backend Build**: ESBuild for efficient server-side bundling
- **Development**: Integrated development server with HMR (Hot Module Replacement)
- **Static Assets**: Proper handling of static assets and attached files
- **Production**: Separate client and server build processes with optimized outputs

## Design System
The application implements a comprehensive design system:

- **Typography**: Inter font family for modern, readable text
- **Color System**: CSS custom properties with semantic color tokens (primary emerald green, secondary indigo)
- **Component Variants**: Class Variance Authority (CVA) for consistent component styling
- **Responsive Design**: Mobile-first approach with Tailwind responsive utilities
- **Accessibility**: Radix UI primitives ensure WCAG compliance and keyboard navigation

# External Dependencies

## UI and Styling
- **Radix UI**: Complete set of accessible UI primitives including dialogs, dropdowns, tooltips, and form controls
- **TailwindCSS**: Utility-first CSS framework with PostCSS for processing
- **Class Variance Authority**: Type-safe component variant handling
- **Lucide React**: Comprehensive icon library for UI elements

## Data Management
- **Drizzle ORM**: Type-safe database query builder with PostgreSQL dialect
- **Drizzle Zod**: Integration between Drizzle and Zod for schema validation
- **Neon Database**: Serverless PostgreSQL database provider (@neondatabase/serverless)
- **TanStack React Query**: Server state management, caching, and synchronization

## Development Tools
- **Vite**: Fast build tool and development server with React plugin support
- **TypeScript**: Static type checking across the entire application
- **ESBuild**: Fast JavaScript bundler for server-side code
- **Chart.js**: Data visualization library for financial charts and graphs

## Backend Infrastructure
- **Express.js**: Web application framework with middleware support
- **Connect-pg-simple**: PostgreSQL session store for Express sessions
- **Date-fns**: Modern date utility library for financial calculations
- **Nanoid**: URL-safe unique string ID generator

## Form and Validation
- **React Hook Form**: Performant forms with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **Hookform/Resolvers**: Integration between React Hook Form and Zod

## Utilities
- **CLSX**: Conditional CSS class utility
- **Tailwind Merge**: Intelligent Tailwind CSS class merging
- **Embla Carousel**: Touch-friendly carousel component for React