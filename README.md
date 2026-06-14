# Postora — AI Social Media OS for Creators & Agencies

Postora is a modern, AI-powered social media management dashboard built to help creators and agencies generate captions, plan content calendars, track analytics, and manage multiple brand portfolios from a single hub.

---

## 🌟 Key Features

- **Multi-Brand Portfolio**: Easily manage several brands with dedicated industry settings, targeted demographics, custom styling, and individual analytics.
- **AI Content Generator**: Craft tailored social media captions, engaging hooks, and matching hashtags for platforms like **Instagram**, **TikTok**, and **LinkedIn**.
- **Content Calendar**: Visually schedule, organize, and view all planned social media posts across active brands.
- **Content Studio**: Refine draft ideas, edit brand assets, and coordinate posts before scheduling them.
- **Analytics Suite**: Monitor key growth metrics, monthly post counts, follower progression, and average engagement rates.
- **Brand Settings**: Tailor each brand's tone of voice, visual identity, target audience profiles, and connected social media channels.

---

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Bundler & Tooling**: Vite
- **Styling**: Tailwind CSS & Vanilla CSS (with CSS Variables)
- **UI Components**: shadcn/ui (powered by Radix UI primitives)
- **Routing**: React Router DOM v6
- **Data Fetching**: TanStack React Query v5
- **Icons**: Lucide React

---

## 🚀 Getting Started

### Prerequisites

You will need either **Node.js** (npm) or **Bun** installed on your system.

### Installation

Clone the repository and install the dependencies:

```bash
# Using npm
npm install

# Using bun
bun install
```

### Running the Application

Start the local development server:

```bash
# Using npm
npm run dev

# Using bun
bun run dev
```

The app will run locally at `http://localhost:8080` (or `http://localhost:5173` depending on port availability).

### Production Build

To build the static assets for production:

```bash
# Using npm
npm run build

# Using bun
bun run build
```

The output files will be created in the `dist/` directory.

### Testing

Run the test suites using Vitest:

```bash
# Run tests once
npm run test

# Run tests in watch mode
npm run test:watch
```

---

## 📂 Directory Structure

```
├── public/              # Static public assets
└── src/
    ├── components/      # Reusable UI & Layout components
    │   ├── layout/      # Sidebar, Switchers, active pill headers
    │   └── ui/          # Radix & shadcn UI primitives (cards, buttons, dialogs, etc.)
    ├── context/         # React Context for global state (e.g., BrandsContext)
    ├── hooks/           # Custom React hooks
    ├── lib/             # Utility library functions (e.g., Tailwind merge, styling)
    ├── pages/           # Page views (Dashboard, Studio, Calendar, Generate, Analytics, Settings)
    ├── App.tsx          # Router configuration and global providers
    ├── main.tsx         # Application entry point
    └── index.css        # Core styling and theme configuration
```

