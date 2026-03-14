# SDS Movie

**SDS Movie** is a full-stack movie discovery web app where users can browse popular movies, search for any title, and maintain a personal watchlist. It features a complete JWT-based authentication system — users can sign up, log in, and their session is secured via an httpOnly cookie. Movie data is sourced in real time from the [TMDB API](https://www.themoviedb.org/), and every movie detail page displays rich information including backdrop, poster, genres, rating, runtime, and overview. The project is built with a clean, component-driven architecture using Next.js App Router, combining Server Components for fast data fetching with React Context and custom hooks for client-side interactivity.

---

## Demo Video

[Watch the demo on Google Drive](https://drive.google.com/file/d/1MPXKQjNiN8cARYa10OOdVdEi-esnuavr/view?usp=sharing)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Auth | JWT (jose) + bcrypt, httpOnly cookies |
| Movie Data | TMDB API v3 |
| State Management | React Context + custom hooks |
| Database | In-memory mock DB (no external DB required) |

---

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
