# Antigravity Agency Portfolio

A modern agency portfolio website built with Next.js, designed to showcase projects, services, and blog posts with a premium aesthetic.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Database:** [PostgreSQL](https://www.postgresql.org/)
- **ORM:** [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication:** [NextAuth.js](https://next-auth.js.org/)
- **Icons:** [Lucide React](https://lucide.dev/) & [Heroicons](https://heroicons.com/)

## Getting Started

### Prerequisites

- Node.js (v20 or later recommended)
- PostgreSQL database

### Installation

1.  Clone the repository:

    ```bash
    git clone <repository-url>
    cd agency_portfolio
    ```

2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Set up environment variables:
    Copy `.env.example` to `.env` and fill in the required values.

    ```bash
    cp .env.example .env
    ```

    Update `.env` with your database credentials (`DATABASE_URL`) and auth secret (`AUTH_SECRET`).

4.  Push the database schema:
    ```bash
    npx drizzle-kit push
    ```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

To build the application for production:

```bash
npm run build
```

## Project Structure

- `src/app`: App Router pages and layouts.
- `src/components`: Reusable UI components.
- `src/lib`: Utility functions and database configuration.
- `drizzle`: Database schema and migrations.
- `public`: Static assets.
