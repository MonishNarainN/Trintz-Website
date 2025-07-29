# TRINTZ AI Startup Website

## Overview

This project is a modern, high-performance website for TRINTZ, an AI startup specializing in custom AI model integration, web development, and data pipeline engineering. The application is built using a full-stack TypeScript architecture with React frontend and Express backend, featuring advanced animations, parallax effects, and interactive visualizations.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Animation**: Multi-library approach using Framer Motion for React animations, GSAP for advanced scroll-triggered animations, and custom WebGL effects
- **State Management**: TanStack Query for server state management with React hooks for local state
- **Routing**: Wouter for lightweight client-side routing
- **Color Scheme**: Monochromatic theme with black/white base and electric blue (#00f0ff) accents, with sandstone color variants

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Development**: Hot module replacement with Vite in development mode

### Build System
- **Frontend**: Vite with React plugin for fast development and optimized production builds
- **Backend**: esbuild for server bundling with external package handling
- **TypeScript**: Strict mode enabled with path mapping for clean imports

## Key Components

### Animation System
- **GSAP Integration**: Advanced scroll-triggered animations, parallax effects, and timeline sequencing
- **Framer Motion**: React-specific animations for layout transitions and micro-interactions
- **Custom Hooks**: Reusable animation hooks (`use-parallax`, `use-scroll-trigger`, `use-magnetic-cursor`)
- **Performance**: RequestAnimationFrame-based animations with intersection observers for efficient triggering

### UI Components
- **Design System**: shadcn/ui components with Radix UI primitives
- **Custom Components**: Magnetic buttons, neural network visualizations, particle systems, animated counters
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Accessibility**: ARIA compliant components with keyboard navigation support

### Content Structure
- **Hero Section**: Neural network visualization with animated statistics
- **Services**: Six core service offerings with interactive cards
- **AI Showcase**: Live demonstrations of AI capabilities and data processing
- **Team Section**: Interactive team member profiles with social links
- **Portfolio**: Project showcase with category filtering and detailed case studies
- **Contact**: Multi-step contact form with service selection and validation

## Data Flow

### Database Schema
- **Users Table**: Basic user authentication structure with UUID primary keys
- **Schema Validation**: Zod schemas for type-safe data validation and transformation
- **ORM Operations**: Type-safe CRUD operations through Drizzle ORM

### State Management
- **Server State**: TanStack Query for API data fetching, caching, and synchronization
- **Client State**: React hooks and context for UI state management
- **Form State**: React Hook Form with Zod resolvers for form validation

### Animation Data Flow
- **Scroll Events**: Centralized scroll event handling with debounced updates
- **Animation Triggers**: Intersection Observer API for viewport-based animation triggering
- **Performance**: Will-change CSS properties and GPU acceleration for smooth animations

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL connection management
- **drizzle-orm**: Type-safe ORM with PostgreSQL dialect
- **@tanstack/react-query**: Server state management and data fetching
- **framer-motion**: React animation library for smooth transitions
- **react-hook-form**: Form state management with validation

### UI/UX Libraries
- **@radix-ui/***: Accessible, unstyled UI primitives (accordion, dialog, select, etc.)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Type-safe variant styling
- **lucide-react**: Consistent icon library

### Animation Libraries
- **gsap**: Professional-grade animation library for advanced effects
- **embla-carousel-react**: Touch-friendly carousel component

### Development Tools
- **vite**: Fast build tool with HMR support
- **typescript**: Static type checking
- **eslint & prettier**: Code formatting and linting
- **@replit/vite-plugin-runtime-error-modal**: Development error handling

## Deployment Strategy

### Development Environment
- **Hot Reload**: Vite middleware integrated with Express for seamless development
- **Type Checking**: Real-time TypeScript compilation with strict mode
- **Database**: Local PostgreSQL connection via environment variables

### Production Build
- **Frontend**: Vite production build with code splitting and optimization
- **Backend**: esbuild bundling with external dependency handling
- **Assets**: Static file serving with proper caching headers
- **Database**: Connection pooling for production PostgreSQL instances

### Environment Configuration
- **DATABASE_URL**: PostgreSQL connection string (required)
- **NODE_ENV**: Environment mode switching (development/production)
- **Build Process**: Automated build pipeline with `npm run build`
- **Deployment**: Single-command deployment with `npm start`

### Performance Optimizations
- **Code Splitting**: Route-based and component-based splitting
- **Tree Shaking**: Unused code elimination in production builds
- **Asset Optimization**: Image optimization and lazy loading
- **Animation Performance**: GPU acceleration and animation frame scheduling