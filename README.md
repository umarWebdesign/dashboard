# React Modern Admin Dashboard Theme

A beautiful, comprehensive, and modern admin dashboard theme built with React, Vite, and Tailwind CSS. This theme features a polished UI, smooth animations with Motion (Framer Motion), charts using Recharts, and hundreds of ready-to-use pages out of the box ranging from Analytics, CRM, E-commerce, Projects, Finance, and more.

## Features

- **Built with React 19 & Vite**: Blazing fast development server and optimized production builds.
- **Tailwind CSS 4**: Highly customizable and utility-first styling.
- **Dynamic Routing**: Built-in sidebar and routing using React Router v7.
- **Beautiful Components**: Custom glass-morphism style cards, polished UI elements, and hundreds of Lucide icons.
- **Smooth Animations**: Page transitions and component animations powered by `motion`.
- **Pre-built Dashboard Modules**:
  - Analytics (Traffic, Revenue, Campaigns, Realtime)
  - E-commerce (Products, Orders, Customers, Checkout, Cart)
  - CRM (Leads, Pipelines, Companies, Contacts)
  - Project Management (Timeline, Tasks, Team, Notes)
  - Finance (Revenue, Expenses, Budget, Billing)
  - Communication & Support
  - Settings & User Management

## Requirements

- Node.js (v18 or higher recommended)
- npm or yarn or pnpm

## Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <your-repo-url>
   cd <your-repo-directory>
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Development Commands

- **Start the development server:**
  ```bash
  npm run dev
  ```
  *This will start the app on `http://localhost:3000`.*

- **Build for production:**
  ```bash
  npm run build
  ```
  *This will generate optimized static assets in the `dist` directory.*

- **Preview the production build locally:**
  ```bash
  npm run preview
  ```

- **Run Type Checks (Linting):**
  ```bash
  npm run lint
  ```

## Making Content Changes

### Modifying Routes and Sidebar

The application uses a centralized routing and navigation structure.

- **To add or modify sidebar links**, edit `src/components/Sidebar.tsx`. You will see sections grouped by modules (e.g., E-commerce, CRM, Finance). Just add a new object to the array:
  ```tsx
  { name: 'Your New Page', path: '/modules/your-module/new-page' }
  ```

- **To register a new route**, edit `src/AppRoutes.tsx`. Import your new component and add it to the `appRoutes` array:
  ```tsx
  import { NewPage } from './pages/modules/your-module/NewPage';
  
  // Inside appRoutes array:
  { path: 'modules/your-module/new-page', element: <NewPage /> },
  ```

### Modifying Pages

All page components are located inside the `src/pages` Directory. The theme provides various modules inside `src/pages/modules/`.

To change the content of a specific page:
1. Locate the page component inside `src/pages/modules/...`
2. You can modify the text, data arrays (acting as mock data), or charts directly.
3. Use the provided reusable components like `<GlassCard />` and `<MetricCard />` located in `src/components/ui/` to maintain consistent styling.

For example, to update the main overview dashboard, you can edit `src/pages/Overview.tsx`.

### Customizing the Theme

- **Colors & Global Styling**: Open `src/index.css`. This file includes Tailwind imports and CSS variables that you can tweak to change the global color scheme or font families (the theme uses 'Inter' and 'JetBrains Mono' by default).
- **Icons**: The theme uses `lucide-react`. To change an icon, simply import a new one from `lucide-react` and replace the existing `<IconName />` tag in the JSX.
- **Animations**: The `<GlassCard />` and other components use `motion/react`. You can adjust the `delay` props or transition layouts easily.

## Deployment

### Deploying to Vercel

1. Create a Vercel account and install the Vercel CLI (optional) or connect your GitHub repository.
2. In Vercel, import your project repository.
3. Vercel will automatically detect that it is a Vite project and apply the correct settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**.

### Deploying to Netlify

1. Connect your repository to Netlify.
2. In the site settings, use:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. If using React Router, ensure you handle SPA routing. Create a `public/_redirects` file with the following content:
   ```
   /* /index.html 200
   ```
4. Deploy the site.

### Deploying manually to a VPS (NGINX / Apache)

1. Run the build command to compile your assets:
   ```bash
   npm run build
   ```
2. Copy the contents of the generated `dist` folder to your web root (e.g., `/var/www/html/`).
3. Make sure to configure your web server (e.g., NGINX) to redirect all traffic to `index.html` to support client-side routing.

*Example Nginx config snippet:*
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

## License

MIT License - feel free to use this in your commercial or personal projects!
