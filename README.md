# 🚀 Aerospace Mission Directory

[![Next.js](https://img.shields.io/badge/Next.js-16.2.3-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.0-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)

A modern, responsive dashboard for exploring SpaceX launch missions with real-time data, analytics, and advanced filtering capabilities.

![Dashboard Preview](https://via.placeholder.com/800x400/3b82f6/ffffff?text=Aerospace+Mission+Directory)

## ✨ Features

- 🚀 **Browse Launches** - View all SpaceX missions with mission patches and details
- 🔍 **Smart Search** - Real-time search with debouncing (300ms)
- 🎛️ **Advanced Filtering** - Filter by All, Upcoming, Past, or Success status
- 📊 **Analytics Dashboard** - Visualize launches per year with interactive bar charts
- ♾️ **Infinite Scroll** - Smooth pagination loading 20 missions at a time
- 📱 **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- ⚡ **Optimized Performance** - Next.js Image optimization, code splitting, and caching
- 🛡️ **Error Handling** - Graceful error boundaries and loading states
- 🎨 **Modern UI** - Clean design with TailwindCSS, smooth transitions, and skeleton loaders

## 🛠️ Tech Stack

| Category | Technology | Version |
|----------|------------|---------|
| Framework | [Next.js](https://nextjs.org/) | 16.2.3 |
| UI Library | [React](https://react.dev/) | 19.2.4 |
| Language | [TypeScript](https://www.typescriptlang.org/) | 5.0 |
| Styling | [TailwindCSS](https://tailwindcss.com/) | 4.0 |
| State (Server) | [TanStack Query](https://tanstack.com/query) | 5.99 |
| State (Client) | [Zustand](https://github.com/pmndrs/zustand) | 5.0.12 |
| HTTP Client | [Axios](https://axios-http.com/) | 1.15.0 |
| Charts | [Recharts](https://recharts.org/) | 3.8.1 |
| Icons | [React Icons](https://react-icons.github.io/react-icons/) | 5.6.0 |

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/bodaHadsvds/Aerospace-Mission-Dashboard.git
cd Aerospace-Mission-Dashboard
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

## 📁 Project Structure

```
space-x/
├── app/                     # Next.js App Router
│   ├── error.tsx           # Global error boundary
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page (Dashboard)
│   └── mission/
│       └── [id]/
│           └── page.tsx    # Mission detail page
├── components/
│   ├── home/               # Home page components
│   │   ├── charts/         # Launches per year chart
│   │   ├── missioncards/   # Mission grid with infinite scroll
│   │   ├── filterComponent/# Filter buttons
│   │   ├── searchComponent/# Search input
│   │   └── singleMissionCard/ # Mission card
│   ├── missionDetalis/     # Mission detail view
│   └── UI/                 # Reusable UI components
├── hooks/                  # Custom React hooks
├── store/                  # Zustand state management
├── apicalls/               # API abstraction layer
├── types/                  # TypeScript definitions
├── utils/                  # Helper functions
├── lib/                    # Providers and utilities
└── axios/                  # Axios configuration
```

## 🏗️ Architecture

This project follows a modern React architecture with clear separation of concerns:

- **Server State**: Managed by TanStack Query (React Query) for caching, deduplication, and synchronization
- **Client State**: Zustand for simple, performant UI state management
- **Component Structure**: Feature-based organization with reusable UI components
- **Data Fetching**: Custom `useFetch` hook wrapping React Query for consistency
- **Error Handling**: React Error Boundaries at route level (`app/error.tsx`)

For detailed architecture documentation, see [ARCHITECTURE.md](./ARCHITECTURE.md).

## 🌐 API Integration

Data is fetched from the [SpaceX Data API v4](https://github.com/r-spacex/SpaceX-API):

| Endpoint | Description |
|----------|-------------|
| `GET /v4/launches` | Fetch all launches |
| `GET /v4/launches/:id` | Fetch single launch details |

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

### Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/bodaHadsvds/Aerospace-Mission-Dashboard)

## 📋 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint for code linting |

## 🔮 Future Enhancements

- [ ] Pagination with page numbers instead of infinite scroll
- [ ] Sorting by date (ascending/descending)
- [ ] Dark mode toggle
- [ ] Server-side rendering for initial data
- [ ] Unit tests with Jest/React Testing Library
- [ ] E2E tests with Playwright
- [ ] PWA support with offline capabilities
- [ ] Additional charts (success rate, rocket types)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [SpaceX Data API](https://github.com/r-spacex/SpaceX-API) for providing the data
- [Vercel](https://vercel.com) for the Next.js framework
- All open-source contributors

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/bodaHadsvds">bodaHadsvds</a>
</p>
