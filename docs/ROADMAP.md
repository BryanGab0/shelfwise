# Shelfwise Roadmap

This roadmap shows where Shelfwise is headed. Priorities may change as the project evolves.

## Vision

**Shelfwise is a beautiful, fast, ad-free home for your reading life.** It's a place to log what you read, rate and review books, see your reading habits in rich stats, and find your next book through people you trust and the mood you're in.

The product follows a few principles:

- **Covers first.** Book covers lead every layout.
- **Mobile-first.** Every screen is designed for phones first, and it can be installed as a PWA.
- **Fast.** Core actions like rating or shelving a book take one or two taps.
- **Discovery by feel.** Find books by mood, pace and theme, not only by genre.
- **Accessible and international.** WCAG 2.1 AA is the baseline, and the codebase is ready for translation from day one.
- **Open source.** Licensed under AGPL-3.0.

## Current phase: visual prototype

The first milestone is a visual prototype. It has no backend: all data comes from mock files, and actions such as signing in, following or shelving are simulated in the browser.

## MVP

### Books & catalog
- [ ] Book pages with cover, synopsis, details, average rating, rating distribution and reviews
- [ ] Catalog powered by Google Books, with Open Library as a complement (covers, ISBNs, editions)
- [ ] Author pages

### Ratings & reviews
- [ ] Ratings from 0.5 to 5 stars in half-star steps
- [ ] Written reviews with spoiler tags
- [ ] Likes on reviews

### Shelves & reading
- [ ] Personal shelves: Want to Read, Currently Reading, Read
- [ ] Reading progress by page or percentage
- [ ] Start and finish dates
- [ ] Yearly reading goal

### Search & discovery
- [ ] Search by title, author or ISBN with instant suggestions
- [ ] Browse by genre
- [ ] Top Rated and Trending lists
- [ ] Reader-voted moods, pace and tags, with mood pages

### Social
- [ ] Public profiles with favorite books, currently reading and recent activity
- [ ] Follow other readers
- [ ] Activity feed from people you follow
- [ ] Privacy controls for profiles and shelves

### Stats
- [ ] Reading statistics: books and pages over time, top genres, rating distribution
- [ ] *Year in Books*, a shareable yearly recap

### Platform
- [ ] Sign in with email or Google
- [ ] Onboarding with favorite genres and suggested readers
- [ ] Goodreads CSV import
- [ ] Installable PWA with offline fallback
- [ ] Light and dark mode
- [ ] Share images for books, reviews and Year in Books
- [ ] Account deletion and data export
- [ ] Pricing page for Shelfwise Plus, an optional supporter plan, with a waitlist until it opens

## Future

- **Shelfwise Plus:** an optional supporter plan with advanced stats, profile customization, a supporter badge, private notes, advanced filters and early access. Everything in the MVP stays free, with no ads
- **Social:** comments on reviews, collaborative lists, book clubs, mentions and notifications
- **Reading log:** a detailed reading diary, re-reads, a "did not finish" shelf and custom shelves
- **Stats:** advanced statistics and custom date ranges
- **Personal:** private notes and quotes for each book, and profile customization
- **Discovery:** personalized recommendations and advanced filters
- **Catalog:** suggest missing books, edition management and series pages
- **Platform:** more languages, native mobile apps, a public API, and StoryGraph import
