# GCE English App

A production-ready Next.js frontend for the GCE English exam paper generation platform. Built with TypeScript, Tailwind CSS, and modern React patterns.

## Features

- 🔐 **Authentication** - Secure signup, login, and session management with JWT
- 📝 **Paper Generation** - AI-powered GCE O-Level English exam paper generation
- 📄 **Document Upload** - PDF upload with OCR text extraction
- 🎨 **Dark/Light Mode** - Full theme support with system preference detection
- 📱 **Responsive Design** - Mobile-first, works on all screen sizes
- ⚡ **Production Ready** - Optimized for performance and SEO

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Theme**: next-themes
- **State**: React Context + Hooks

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- GCE English Backend running on `http://localhost:8000`

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd gce-english-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Update `.env.local` with your backend URL:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/            # Auth pages (login, signup)
│   ├── (dashboard)/       # Protected dashboard pages
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing page
├── components/
│   ├── layout/            # Layout components (Header, Footer, etc.)
│   ├── providers/         # Context providers
│   └── ui/                # Reusable UI components
├── config/
│   └── constants.ts       # App constants and options
├── contexts/
│   ├── auth-context.tsx   # Authentication context
│   └── toast-context.tsx  # Toast notifications context
├── lib/
│   ├── api/               # API client and endpoints
│   ├── hooks/             # Custom React hooks
│   └── utils.ts           # Utility functions
└── types/
    └── index.ts           # TypeScript type definitions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run type-check` - Run TypeScript type checking

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/login` | User login |
| `/signup` | User registration |
| `/dashboard` | User dashboard (protected) |
| `/generate` | Paper generation (protected) |
| `/upload` | Document upload (protected) |
| `/admin` | Admin sync dashboard (protected) |

## API Integration

The app integrates with the GCE English Backend API:

- **Auth Endpoints**: `/auth/signup`, `/auth/login`, `/auth/me`
- **Document Endpoints**: `/documents/generate`, `/documents/ingest`
- **Sync Endpoints**: `/sync`, `/sync/status`

See `src/lib/api/` for implementation details.

## Theme Customization

The app uses CSS custom properties for theming. Modify `src/app/globals.css` to customize colors:

```css
:root {
  --background: 250 250 250;
  --foreground: 15 23 42;
  --primary: 99 102 241;
  /* ... */
}

.dark {
  --background: 2 6 23;
  --foreground: 248 250 252;
  /* ... */
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API URL | `http://localhost:8000` |

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Docker

```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
EXPOSE 3000
CMD ["node", "server.js"]
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is private and proprietary.
