# Aerospace Mission Directory - Architecture Documentation

## Overview

A Next.js 16 application that displays SpaceX launch data through an interactive dashboard. The application provides features including mission listings with filtering and search, analytics visualization, infinite scroll pagination, and detailed mission views.

---

## Technology Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| Framework | Next.js 16.2.3 | React framework with App Router |
| Runtime | React 19.2.4 + React DOM 19.2.4 | UI library |
| Language | TypeScript 5 | Type safety |
| Styling | TailwindCSS 4 | Utility-first CSS |
| State (Server) | TanStack Query 5.99 | Server state management, caching |
| State (Client) | Zustand 5.0.12 | UI state management |
| HTTP Client | Axios 1.15.0 | API requests |
| Charts | Recharts 3.8.1 | Data visualization |
| Icons | React Icons 5.6.0 | Icon library |

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        Next.js App Router                        │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐   │
│  │   / (Home)  │  │ /mission/[id]│  │   Layout & Providers │   │
│  │             │  │   (Details)  │  │                      │   │
│  │ ┌─────────┐ │  │  ┌────────┐ │  │ ┌────────────────┐  │   │
│  │ │ Launches│ │  │  │ Mission│ │  │ │ RootLayout     │  │   │
│  │ │ Chart   │ │  │  │ Details│ │  │ │ - Fonts        │  │   │
│  │ └─────────┘ │  │  └────────┘ │  │ │ - Global Styles│  │   │
│  │ ┌─────────┐ │  │             │  │ │ - Providers    │  │   │
│  │ │ Mission │ │  │             │  │ └────────────────┘  │   │
│  │ │ Cards   │ │  │             │  │                      │   │
│  │ └─────────┘ │  │             │  │                      │   │
│  └─────────────┘  └─────────────┘  └─────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        Components Layer                           │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐    │
│  │   home/         │  │  missionDetalis/│  │    UI/       │    │
│  │   - charts      │  │   - index.tsx   │  │   - container│    │
│  │   - missioncards│  │                 │  │   - sectionTitle│  │
│  │   - filterComp..│  │                 │  │   - backbutton │   │
│  │   - searchComp..│  │                 │  │   - emptylist  │   │
│  │   - singleM..   │  │                 │  │   - errorMsg   │   │
│  └─────────────────┘  └─────────────────┘  │   - Skeleton   │    │
│                                            └──────────────┘    │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                          Data Layer                               │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────────┐   │
│  │   Hooks      │  │   Store      │  │     API Calls       │   │
│  │   useFetch   │  │   useMission │  │   - getLaunches     │   │
│  │   useDebounce│  │   Store      │  │   - showLaunches    │   │
│  └──────────────┘  └──────────────┘  └─────────────────────┘   │
│                                              │                  │
└──────────────────────────────────────────────┼──────────────────┘
                                               │
                                               ▼
                                    ┌─────────────────────┐
                                    │   SpaceX API v4     │
                                    │   api.spacexdata.com│
                                    └─────────────────────┘
```

---

## Directory Structure

```
space-x/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with fonts, providers
│   ├── page.tsx                 # Home page (Dashboard)
│   ├── globals.css              # Global styles
│   ├── mission/
│   │   └── [id]/
│   │       └── page.tsx         # Mission detail page (dynamic route)
├── components/
│   ├── home/
│   │   ├── charts/              # Launches per year bar chart
│   │   ├── missioncards/        # Mission grid with infinite scroll
│   │   ├── filterCompoent/      # Filter buttons (all/upcoming/past/success)
│   │   ├── searchComponent/     # Search input
│   │   └── singleMissionCard/   # Individual mission card
│   ├── missionDetalis/          # Mission detail component
│   └── UI/                      # Reusable UI components
│       ├── container/           # Layout wrapper
│       ├── sectionTitle/        # Section headers
│       ├── backbutton/          # Navigation back button
│       ├── emptylist/           # Empty state display
│       ├── errorMessage/        # Error state display
│       └── SkeletonCard/        # Loading skeleton
├── hooks/
│   ├── useFetch/                # TanStack Query wrapper hook
│   └── useDebounce/             # Search debounce hook
├── store/
│   └── useMissionStore.ts       # Zustand store for filters/search
├── apicalls/
│   ├── lunches.ts               # fetch all launches (Axios)
│   └── showLunches.ts           # fetch single launch (fetch API)
├── types/
│   └── index.ts                 # Shared TypeScript types
├── utils/
│   └── index.tsx                # Helper functions (launches per year)
├── lib/
│   ├── providers/               # React Query provider setup
│   └── utils.ts                 # Utility functions
├── axios/
│   └── global.ts                # Axios instance configuration
└── next.config.ts               # Next.js configuration
```

---

## Data Flow

### 1. Server Data Flow (React Query)

```
Component -> useFetch Hook -> API Functions -> Axios -> SpaceX API
                │                    │
                ▼                    ▼
         React Query Cache        Response
                │
                ▼
            UI State
```

**Example:** `MissionCards` → `useFetch({ queryKey: ['launches'], fetchFn: getLaunches })` → `getLaunches()` → Axios → `api.spacexdata.com/v4/launches`

### 2. Client State Flow (Zustand)

```
User Action -> Store Action -> State Update -> Component Re-render
                │
                ▼
           Persisted in Memory
```

**Example:** User clicks filter → `setFilter('upcoming')` → ` missioncards` re-filters data

### 3. Search Flow with Debounce

```
User Input -> onChange -> setSearch -> useDebounce(300ms) -> Filter Update
```

---

## State Management

### Server State (React Query / TanStack Query)

- **Purpose:** Managing API data, caching, loading/error states
- **Key features:**
  - Automatic caching
  - Background refetching
  - Error handling
  - Loading states

**Configuration in `lib/providers/index.tsx`:**
```typescript
const queryClient = new QueryClient()
<QueryClientProvider client={queryClient}>
```

### Client State (Zustand)

- **Purpose:** UI state that doesn't need server synchronization
- **Store file:** `store/useMissionStore.ts`
- **State items:**
  - `filter`: Current filter selection ("all" | "upcoming" | "past" | "success")
  - `search`: Search query string

**Benefits:**
- Minimal boilerplate
- No Provider wrappers needed
- TypeScript support out of box

---

## Component Architecture

### Page Components

| Page | Route | Main Components |
|------|-------|-----------------|
| Home | `/` | `LaunchesChart`, `MissionCards` |
| Mission Detail | `/mission/[id]` | `FetchMissionDetalis` (async) with Suspense |

### Key Components

#### `MissionCards` (`components/home/missioncards/`)
- Main feature component
- Handles filtering, search, and infinite scroll
- 20 items per page with IntersectionObserver
- Loading states with `SkeletonCard`

#### `LaunchesChart` (`components/home/charts/`)
- Recharts bar chart
- Aggregates launches by year using `getLaunchesPerYear`
- Shows loading spinner while fetching

#### `FilterComponent` (`components/home/filterCompoent/`)
- Four filter options: all, upcoming, past, success
- Updates Zustand store on selection

#### `SearchComponent` (`components/home/searchComponent/`)
- Search input with debounced updates
- Updates Zustand store after 300ms delay

---

## API Integration

### HTTP Client Setup

**Axios Configuration** (`axios/global.ts`):
```typescript
baseURL: "https://api.spacexdata.com/v4"
headers: { "Content-Type": "application/json" }
```

### API Functions

| Function | File | Method | Endpoint | Description |
|----------|------|--------|----------|-------------|
| `getLaunches` | `apicalls/lunches.ts` | GET | `/launches` | Fetch all launches |
| `showLaunches` | `apicalls/showLunches.ts` | GET | `/launches/:id` | Fetch single launch |

**Note:** `showLaunches` uses native `fetch` for SSR compatibility on detail page.

### Data Types

**Launch Type** (`types/index.ts`):
```typescript
type Launch = {
  id: string;
  name: string;
  date_utc: string;
  success: boolean | null;
  details: string | null;
  upcoming: boolean;
  links: { patch: { small: string | null; large: string | null } };
};
```

---

## Key Design Patterns

### 1. Custom Hook for Data Fetching

The `useFetch` hook wraps React Query for consistent data fetching:

```typescript
const { data, isLoading, error } = useFetch({
  queryKey: ["launches"],
  fetchFn: getLaunches,
});
```

### 2. Infinite Scroll Pattern

Uses IntersectionObserver to load more items:
- Initial load: 20 items (`LIMIT`)
- Trigger: Scroll to loader element
- Batch size: 20 items
- Artificial delay: 300ms for UX

### 3. Filtering Strategy

Client-side filtering on full dataset:
```
1. Fetch all launches once
2. Filter by type (upcoming/past/success)
3. Filter by search query (name)
4. Slice for pagination (0 to visibleCount)
```

### 4. Revalidation & Caching

- React Query default caching
- No manual cache invalidation
- Data refetches on window focus (React Query default)

---

## Performance Considerations

1. **Debounced Search:** 300ms delay prevents excessive re-renders
2. **Memoized Filtering:** `useMemo` for filtered data
3. **React Query Caching:** Automatic request deduplication
4. **Image Domain Config:** Configured in `next.config.ts` for external images
5. **Suspense:** Used on detail page with `SkeletonCard` fallback
6. **Infinite Scroll:** Progressive loading instead of full dataset render

---

## Environment Configuration

**Next.js Config** (`next.config.ts`):
```typescript
images: {
  domains: ["images2.imgbox.com"]
}
```

---

## Future Considerations

- Implement authentication and authorization
- Unit testing with React Testing Library
- E2E testing with Playwright
