# Yaroslav Krupoder — Personal Portfolio

Personal portfolio and developer showcase for [yaroslav-k-v.github.io](https://yaroslav-k-v.github.io).

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler & Dev Server**: Vite
- **Styling**: Tailwind CSS (industrial dark theme tokens)
- **Animations & Micro-interactions**: Framer Motion
- **Icons**: Lucide React + custom SVG brand icons
- **CI/CD**: GitHub Actions automated deployment to GitHub Pages

## Project Structure

```text
├── public/              # Static assets (robots.txt, sitemap.xml, llms.txt, 404.html redirect)
├── scripts/             # Build utilities (copy-routes.js for clean static routes)
├── src/
│   ├── __tests__/       # Automated test suites
│   ├── components/      # Reusable UI components (Navbar, Footer, ProjectModal, Icons)
│   ├── data/            # Structured data (projects, experience, skills, contacts)
│   ├── i18n/            # Multi-language translations and locale context (EN, UA, BG)
│   ├── utils/           # Routing, platform helpers, and profile summary utilities
│   ├── views/           # Page views (HomeView, AboutView, ProjectsView, ContactsView)
│   ├── App.tsx          # Client-side router & theme manager
│   ├── main.tsx         # Application entry point
│   └── types.ts         # TypeScript definitions
├── tailwind.config.js   # Tailwind CSS configuration
└── vite.config.ts       # Vite configuration
```

## Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Typecheck and build for production
npm run build

# Install Chromium and run browser, keyboard, mobile, and accessibility tests
npx playwright install chromium-headless-shell
npm run test:e2e

# Preview production build locally
npm run preview
```

The browser tests check all three locales, WCAG-tagged axe rules, keyboard
navigation, dialog scrolling, and phone-sized viewports. Contact form tests
intercept requests and simulate success, server errors, and loss of connection;
they never send a real message or verify actual delivery. Automated accessibility
checks do not replace testing with assistive technology or a physical phone.
Product and technology names (such as GitHub, TypeScript, React, AI, and API)
remain in their original form across translations.

## Deployment

Pushes to the `static` branch automatically trigger the GitHub Actions workflow (`.github/workflows/deploy.yml`), which builds the static bundle and deploys `dist/` directly to GitHub Pages.
