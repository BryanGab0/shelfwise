# Shelfwise

A modern, ad-free home for your reading life — track what you read, rate and review books, follow other readers, and discover your next book by genre, mood and what's trending.

Inspired by Goodreads, StoryGraph and Letterboxd, with a cover-first, mobile-first design.

> **Status:** early development. See the [roadmap](docs/ROADMAP.md).

## Planned features

- Book pages with cover, synopsis, average rating and reviews
- Half-star ratings (0.5–5) and reviews with spoiler tags
- Personal shelves: Want to Read, Currently Reading, Read
- Search and discovery: genres, moods, top rated, trending
- Public profiles with reading statistics and a yearly _Year in Books_
- Follow readers, activity feed, likes on reviews
- Installable as a PWA

## Development

Requires Node.js 24.

The pages read from a PostgreSQL database, so set it up first (see [Database](#database)).

```bash
npm install
npm run dev            # http://localhost:3000
npm test               # unit tests (Vitest)
npm run build
npx playwright install chromium   # first time only
npm run test:e2e       # end-to-end smoke tests (Playwright) against the build
```

### Database

The pages read from PostgreSQL through Prisma, filled with the mock data in `/data`. Set `DATABASE_URL` and `DATABASE_URL_UNPOOLED` in `.env` to a development database (a Neon branch or a local PostgreSQL), then:

```bash
npm run db:migrate         # apply the migrations
npm run db:seed            # replace all data with the mock data (refuses to run in production)
npm run test:integration   # integration tests; they reset the database with the mock data
```

## Configuration

Secrets (API keys, credentials) live only in a local `.env` file, which is git-ignored. Copy `.env.example` to `.env` and fill in your values.

## License

Shelfwise is free software licensed under the [GNU Affero General Public License v3.0](LICENSE) (AGPL-3.0). If you run a modified version as a network service, you must make its source code available to its users.
