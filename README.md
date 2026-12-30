# Harsh Netawat · Portfolio

Developer portfolio with three interactive demos, architecture notes, a résumé download, theme switch and a database-backed contact form.

[Local preview](http://localhost:3004) · [Live site](https://harshnetawat-portfolio.vercel.app)

![Desktop view](screenshots/1440.png)

[Mobile screenshot](screenshots/390.png) · [Tablet screenshot](screenshots/768.png)

## Run locally

Use Node.js 24, npm, Git and a dedicated PostgreSQL database. Next.js App Router and TypeScript serve the UI and API together. Tailwind CSS handles utilities. Prisma manages PostgreSQL, and Zod validates submitted data. 

1. Clone this repository, enter its directory and run `npm ci`. With npm 12, review any blocked Prisma engine scripts and approve the Prisma packages if needed.
2. Copy `.env.example` to `.env`. Set DATABASE_URL to your database connection string and BETTER_AUTH_URL to http://localhost:3004 without a trailing slash (used for origin validation). 
3. Run `npx prisma generate`, then `npm run migrate`. Start with `npm run dev`. `npm run seed` intentionally creates no personal data. Set TASK_URL, STORE_URL and BLOG_URL to the verified HTTPS demos before the production build. TASK_REPO, STORE_REPO and BLOG_REPO optionally override the linked GitHub repositories. Local mode uses ports 3001–3003.
4. Run `npm test` in a second terminal with a disposable database. Tests write sample records. Stop dev before running `npm run build` and `npm start`.

## Hosting

Create a dedicated Neon project and use its direct SSL URL for migrations. Import the repository in Vercel with the Next.js preset. Set the same environment variables for production with the actual HTTPS origin, a unique secret where applicable and a Neon pooled runtime URL. Run migrations with the direct URL from a trusted release environment before deploying. Seed as described above. Keep previews on separate databases. Check the deployed origin, public page, validation and permissions before sharing. Never commit .env.



## Contact inbox

BETTER_AUTH_URL is the canonical website origin for request validation. The portfolio has no login and requires no Better Auth secret. Open the Message table in the Neon console or run `npx prisma studio` locally against your database. Only database operators have inbox access. Messages are saved without email forwarding. Remove old messages once dealt with. The limit is five POST attempts per minute per Vercel client IP. Run contact tests on a fresh minute.

## Project evidence

- [Daymark](https://harshnetawat-portfolio.vercel.app/projects/task-manager), [Stillroom](https://harshnetawat-portfolio.vercel.app/projects/mini-store) and [Margin](https://harshnetawat-portfolio.vercel.app/projects/blog-cms) each include a request diagram, screenshots and a link to the permission tests. Choose **Try demo** on the app to get private sample data.
- [BookNow seat simulator](app/Booking.tsx) illustrates a seat conflict using browser state. It does not run the original Express/MySQL backend or sell tickets.
- [Customer segmentation notebook](public/customer-segmentation.ipynb) includes a reproducible chart from the aggregate results of 4,338 customers. The first code cell uses pandas and matplotlib. Customer IDs and raw transactions are excluded.
