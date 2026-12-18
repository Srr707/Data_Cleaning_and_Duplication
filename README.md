# Data Cleaning and Deduplication Studio

A web application built with React, TypeScript, Vite, and Tailwind CSS for cleaning and deduplicating tabular datasets (CSV and Excel).

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Tailwind CSS, PostCSS, Autoprefixer
- **Icons:** Lucide React
- **Data Parsing & Export:** PapaParse (CSV), SheetJS / `xlsx` (Excel)
- **Fuzzy Matching:** Fuse.js
- **Backend / Database:** Supabase (`@supabase/supabase-js`)
- **Linting & Type Checking:** ESLint, TypeScript ESLint

## Quick Start (Setup & Run)

### Prerequisites

- Node.js (v18 or higher recommended)
- npm

### Install, Configure & Start

Run the following command to install dependencies, create your `.env` file (if you're using Supabase), and start the development server in one step:

**macOS / Linux:**
```bash
npm install && cat <<EOF> .env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
EOF
npm run dev
