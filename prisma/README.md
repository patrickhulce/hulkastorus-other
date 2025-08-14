# Prisma Database Setup

This directory contains the Prisma schema and configuration for the Hulkastorus project.

## Schema Overview

The database schema includes four main models as defined in the architecture:

- **User**: Core user account information with authentication details
- **Directory**: Hierarchical file organization with permissions and expiry policies
- **File**: File metadata and storage information
- **ApiKey**: API authentication keys for programmatic access

## Getting Started

### 1. Environment Setup

Make sure you have a `DATABASE_URL` in your `.env` file:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/hulkastorus"
```

### 2. Database Commands

```bash
# Generate Prisma client
npm run db:generate

# Push schema changes to database (for development)
npm run db:push

# Create and run migrations (for production)
npm run db:migrate

# Open Prisma Studio (database GUI)
npm run db:studio

# Seed the database with test data
npm run db:seed
```

### 3. Using Prisma in Your Code

Import the Prisma client:

```typescript
import {prisma} from "@/lib/db";
```

Example usage:

```typescript
// Create a user
const user = await prisma.user.create({
  data: {
    email: "user@example.com",
    password: hashedPassword,
    first_name: "John",
    last_name: "Doe",
  },
});

// Find user with related data
const userWithFiles = await prisma.user.findUnique({
  where: {id: userId},
  include: {
    files: true,
    directories: true,
  },
});
```

## Model Relationships

- **User** → **Directory** (one-to-many)
- **User** → **File** (one-to-many)
- **User** → **ApiKey** (one-to-many)
- **Directory** → **Directory** (self-referencing for hierarchy)
- **Directory** → **File** (one-to-many)

## Key Features

- **Row-level security**: All models include user ownership
- **Cascade deletes**: Deleting a user removes all associated data
- **Unique constraints**: Email addresses and API keys are unique
- **Timestamps**: All models include created_at and updated_at fields
- **Soft deletes**: Files can be marked as expired rather than deleted

## Development Workflow

1. Make changes to `schema.prisma`
2. Run `npm run db:generate` to update the client
3. Run `npm run db:push` to apply changes to your development database
4. Test your changes
5. Create a migration with `npm run db:migrate` when ready for production

## Seeding

The seed file (`seed.ts`) creates:

- A test user with verified email
- A root directory for the test user
- A test API key

Run with: `npm run db:seed`
