# Travel SaaS Platform

A comprehensive travel management SaaS platform built with Next.js, Prisma, PostgreSQL, and Stripe.

## Features

- **Lead Management**: Track and manage leads through the entire sales funnel
- **Trip Planning**: Create and manage trips with detailed planning capabilities
- **Booking System**: Handle all types of bookings (flights, hotels, car rentals, activities, etc.)
- **Supplier Management**: Manage your network of suppliers with ratings and contact information
- **Multi-User Access**: Role-based access control (Super Admin, Admin, Manager, User)
- **Dashboard**: Comprehensive analytics and overview of your business
- **Transparency Between Departments**: Activity logs and notifications for cross-department visibility
- **Multi-Tenant System**: Complete isolation between organizations
- **Stripe Billing**: Integrated subscription management with multiple plans

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Payments**: Stripe
- **UI**: Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form with Zod validation

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- PostgreSQL database
- Stripe account (for payments)

### Installation

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Set up your environment variables:

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Required environment variables:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/travel_saas?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key-here" # Generate with: openssl rand -base64 32

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..." # Get from Stripe Dashboard
```

3. Set up the database:

```bash
# Generate Prisma Client
npm run db:generate

# Push schema to database
npm run db:push

# Or run migrations
npm run db:migrate
```

4. Seed the database (optional):

Create an initial organization and admin user:

```bash
# You'll need to create a seed script or manually create via Prisma Studio
npm run db:studio
```

5. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The platform uses a multi-tenant architecture with the following main models:

- **Organization**: Top-level tenant isolation
- **User**: Users with role-based access
- **Department**: Department organization for transparency
- **Lead**: Lead management
- **Trip**: Trip planning
- **Booking**: Booking management
- **Supplier**: Supplier network
- **Subscription**: Stripe subscription management
- **Activity**: Activity logging for transparency
- **Notification**: Cross-department notifications

## API Routes

All API routes are protected and require authentication:

- `/api/leads` - Lead management
- `/api/trips` - Trip management
- `/api/bookings` - Booking management
- `/api/suppliers` - Supplier management
- `/api/dashboard` - Dashboard analytics
- `/api/activities` - Activity logs
- `/api/departments` - Department management
- `/api/stripe/*` - Stripe integration

## User Roles

- **SUPER_ADMIN**: Full system access
- **ADMIN**: Organization-level admin
- **MANAGER**: Department manager
- **USER**: Standard user

## Stripe Integration

The platform includes Stripe integration for subscription management:

1. Create checkout sessions via `/api/stripe/create-checkout`
2. Webhook handler at `/api/stripe/webhook` for subscription events
3. Three subscription plans: Basic ($29), Professional ($99), Enterprise ($299)

## Multi-Tenant Architecture

The platform is fully multi-tenant:
- Each organization has complete data isolation
- Users belong to a single organization
- All queries are automatically scoped to the user's organization
- Departments provide additional organization within tenants

## Transparency Features

- **Activity Logs**: All major actions are logged with user, timestamp, and context
- **Cross-Department Visibility**: Activities can be filtered by department
- **Notifications**: System notifications for important events
- **Dashboard Analytics**: Department-level filtering for insights

## Development

### Database Management

```bash
# Generate Prisma Client after schema changes
npm run db:generate

# Push schema changes (development)
npm run db:push

# Create and run migrations (production)
npm run db:migrate

# Open Prisma Studio (database GUI)
npm run db:studio
```

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard page
│   ├── leads/             # Lead management pages
│   ├── trips/             # Trip planning pages
│   ├── bookings/          # Booking pages
│   ├── suppliers/         # Supplier pages
│   ├── activities/        # Activity log page
│   └── settings/          # Settings page
├── components/            # React components
│   └── layout/            # Layout components
├── lib/                   # Utility libraries
│   ├── prisma.ts         # Prisma client
│   ├── auth.ts           # NextAuth configuration
│   ├── api-utils.ts      # API utilities
│   └── stripe.ts         # Stripe configuration
├── prisma/                # Prisma schema
│   └── schema.prisma     # Database schema
└── types/                 # TypeScript type definitions
```

## Security Considerations

- All API routes require authentication
- Role-based access control for sensitive operations
- Multi-tenant data isolation
- Password hashing with bcrypt
- Environment variables for sensitive data
- Stripe webhook signature verification

## License

This project is private and proprietary.

## Support

For issues and questions, please contact the development team.

