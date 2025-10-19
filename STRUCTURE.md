# Project Structure

This document outlines the improved property management system architecture.

## Core Features
- **Property Management System**: Manage real estate properties (mieszkania, garaże, lokale użytkowe, etc.)
- **Project/Investment Management**: Group properties under projects (optional)
- **Dual Property Creation**: 
  1. From project context (project pre-filled and locked)
  2. From global dashboard tabs (project optional, type pre-filled)
- **Flexible Architecture**: Properties can exist with or without assigned projects
- **Admin Dashboard**: Comprehensive management interface
- **Price Transparency**: Public property listings and search

## Directory Structure

```
src/
├── app/                          # Next.js 14 App Router
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Main property dashboard 
│   ├── admin/                   # Administrative interface
│   │   ├── page.tsx            # Admin main page
│   │   ├── dashboard/          # Admin dashboard
│   │   ├── company/            # Company settings
│   │   ├── projects/           # Project management
│   │   │   └── [id]/          # Individual project pages
│   │   │       ├── page.tsx   # Project detail/management
│   │   │       └── properties/ # Project-specific property management
│   │   │           ├── create/ # Create property in project context
│   │   │           └── [propertyId]/edit/ # Edit property in project
│   │   └── properties/         # Global property management
│   │       ├── create/        # Global property creation
│   │       └── [id]/edit/     # Global property editing
│   └── properties/             # Public property listings
│       ├── page.tsx           # Property search/listing
│       └── [id]/              # Individual property pages
├── components/                  # Reusable UI components
│   ├── admin/                  # Admin-specific components
│   │   ├── PropertiesByTypeSection.tsx  # Property type tabs
│   │   ├── PropertiesTab.tsx            # Project properties table
│   │   └── dashboard/                   # Dashboard components
│   ├── properties/             # Property-related components
│   │   ├── PropertyGrid.tsx    # Property grid display
│   │   ├── PropertyFilters.tsx # Search/filter controls
│   │   └── PropertyResultsSummary.tsx # Results summary
│   ├── shared/                 # Shared components
│   └── ui/                     # Base UI components
├── config/                     # Configuration constants
│   ├── index.ts               # Main config exports
│   ├── propertyTypes.ts       # Property type definitions
│   ├── propertyStatus.ts      # Property status definitions
│   └── propertyFields.ts      # Property field configurations
├── lib/                       # Utility libraries
│   ├── supabase.ts           # Database client and functions
│   ├── utils.ts              # Helper functions
│   └── theme.ts              # Material-UI theme
├── types/                     # TypeScript type definitions
│   └── index.ts              # Main type exports
└── contexts/                  # React contexts
    └── ThemeProvider.tsx     # Theme context
```

## Property Management Workflows

### 1. From Project Context
- **Path**: `/admin/projects/[id]` → "Dodaj nieruchomość" button
- **Target**: `/admin/projects/[id]/properties/create`
- **Behavior**: 
  - Project field is pre-filled and disabled
  - User selects property type and fills details
  - Property is automatically associated with the project

### 2. From Global Dashboard
- **Path**: `/admin/dashboard` → Property type tabs → "Dodaj [typ]" button
- **Target**: `/admin/properties/create?type=[propertyType]`
- **Behavior**:
  - Property type is pre-filled based on selected tab
  - Project field is optional (can be left empty or selected from dropdown)
  - Allows creating standalone properties without project association

### 3. Property Editing
- **Global Edit Path**: `/admin/properties/[id]/edit`
- **Behavior**:
  - Can change property type
  - Can change or remove project assignment
  - Full flexibility in property management

## Database Schema (Supabase)

### Properties Table
```sql
CREATE TABLE properties (
  id UUID PRIMARY KEY,
  project_id UUID REFERENCES projects(id) ON DELETE SET NULL, -- Optional
  identifier TEXT NOT NULL,
  type TEXT NOT NULL,
  floor_area DECIMAL(8,2) NOT NULL,
  rooms INTEGER NOT NULL,
  price_total DECIMAL(12,2) NOT NULL,
  price_per_sqm DECIMAL(10,2) NOT NULL,
  status TEXT CHECK (status IN ('available', 'reserved', 'sold')),
  primary_image TEXT,
  gallery_images TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Projects Table
```sql
CREATE TABLE projects (
  id UUID PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT NOT NULL,
  sales_office_address TEXT NOT NULL,
  prospectus_url TEXT,
  primary_image TEXT,
  gallery_images TEXT[],
  sales_start_date DATE NOT NULL,
  sales_end_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Key Components

### Property Management
- **PropertiesByTypeSection**: Displays properties by type with global creation buttons
- **PropertyGrid**: Grid layout for property listings with search and filtering
- **PropertyFilters**: Advanced search and filtering interface
- **PropertiesTab**: Table view for properties within a specific project

### Admin Interface
- **Dashboard**: Main admin interface with property type tabs
- **Project Management**: Create and manage real estate projects/investments
- **Company Settings**: Configure company information and branding

## Property Types
- **mieszkanie** (Apartments)
- **dom** (Houses) 
- **garaz** (Garages)
- **lokal** (Commercial spaces)
- **pokoj** (Rooms)
- **dzialka** (Plots)

## Property Status
- **available** (Dostępna)
- **reserved** (Zarezerwowana) 
- **sold** (Sprzedana)

## Migration Notes
To migrate from the previous units-based system to the new properties system:

1. Run the migration script: `database/migrate_units_to_properties.sql`
2. Update your Supabase database schema
3. The application now supports:
   - Properties with optional project assignment (project_id can be NULL)
   - Dual creation workflows (project context vs global dashboard)
   - Flexible property management without forced project association
├── types/                    # TypeScript type definitions
│   └── index.ts             # All type exports
├── utils/                    # Business logic utilities
│   ├── validation.ts        # Form validation functions
│   └── filters.ts           # Data filtering and sorting
└── config/                   # Configuration files
    └── defaults.json        # Default application settings
```

## Key Improvements

### 1. **Component Organization**
- **UI Components**: Generic, reusable UI elements (`components/ui/`)
- **Feature Components**: Specific to properties, admin, etc. (`components/properties/`, `components/admin/`)
- **Form Components**: Reusable form components (`components/forms/`)

### 2. **Context Management**
- Moved providers to `contexts/` directory
- Better separation of concerns for state management
- Improved type safety with context interfaces

### 3. **Custom Hooks**
- Authentication logic in `useAuth`
- Data fetching patterns in `useData`
- Reusable business logic extracted from components

### 4. **Utilities & Validation**
- Form validation logic separated into `utils/validation.ts`
- Data filtering and sorting in `utils/filters.ts`
- Better separation of concerns

### 5. **Type Safety**
- All types centralized in `types/index.ts`
- Consistent TypeScript interfaces
- Better type checking across components

## Usage Examples

### Importing Components
```tsx
import { StatusChip, PropertyGrid } from '@/components';
import { useAuth, useProjects } from '@/hooks';
import { CompanyProvider } from '@/contexts';
```

### Using Custom Hooks
```tsx
const { user, loading, requireAuth } = useAuth();
const { projects, createProject, updateProject } = useProjects();
```

### Form Validation
```tsx
import { validateCompanyForm } from '@/utils/validation';

const errors = validateCompanyForm(formData);
```

## Benefits

1. **Better Maintainability**: Clear separation of concerns
2. **Improved Reusability**: Components can be easily reused
3. **Type Safety**: Better TypeScript support
4. **Developer Experience**: Easier to find and modify code
5. **Scalability**: Structure supports growth and new features
6. **Testing**: Easier to test individual components and utilities

## Migration Notes

- Old component imports need to be updated to new paths
- Context providers moved from `app/providers/` to `contexts/`
- Some components have been refactored for better reusability
- Form validation logic extracted to utilities
