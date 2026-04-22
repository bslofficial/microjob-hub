# MicroJob Hub

Bangladesh's dedicated micro-job marketplace connecting skilled freelancers with clients across the country. Built for the local market with support for bKash, Nagad, and BDT pricing.

## What It Is

MicroJob Hub is a full-featured marketplace landing page featuring:

- **Hero section** with live job search, key stats, and quick category filters
- **Job board** with 9 realistic sample listings across Web Development, Design, Data Entry, Digital Marketing, Video Editing, Content Writing, and Translation — filterable by category with a live search
- **Worker registration form** powered by Netlify Forms — collects name, mobile number, email, division, primary skill, experience level, bio, and optional portfolio URL
- **How It Works** section explaining the 3-step process for clients
- **FAQ page** with Bangladesh-specific questions and answers
- **Responsive navigation** and footer with local payment method information

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Router | TanStack Router v1 (file-based) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS |
| Forms | Netlify Forms |
| Language | TypeScript 5.7 (strict mode) |
| Fonts | Sora (headings) + Nunito (body) via Google Fonts |
| Deployment | Netlify |

## Running Locally

```bash
# Install dependencies
npm install

# Start the development server (uses Netlify CLI for full feature emulation)
npm run dev
```

The dev server runs at `http://localhost:3000` (or `http://localhost:8888` via `netlify dev`).

> **Note:** Netlify Forms submissions require a live Netlify deployment to work. They will not process in local development.

## Project Structure

```
src/
  routes/
    __root.tsx      # Root layout and <head> metadata
    index.tsx       # Main marketplace page (hero, job board, registration)
    faq.tsx         # FAQ page
  styles.css        # Global styles, CSS variables, animations
public/
  worker-registration.html   # Netlify Forms static skeleton (required)
```

## Deployment

This project is configured for Netlify. Push to your connected repository and Netlify handles the build automatically using the settings in `netlify.toml`.
