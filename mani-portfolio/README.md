# M. Mani Sankar - 3D Portfolio

React + Vite + Tailwind + React Three Fiber, with a Vercel serverless contact endpoint.

## Run locally
```bash
npm install
npm run dev
```

## Edit your content
All text, projects, skills, goals and links live in `src/data/portfolio.js`.
Lines marked `TODO` need your real information (for example your LinkedIn URL and school years).

## Add your resume
Put your PDF at `public/resume.pdf`. The Download Resume button serves it directly.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In vercel.com, click **Add New > Project** and import the repository.
3. Framework preset: **Vite** (already set in `vercel.json`). Build command `npm run build`, output `dist`.
4. Under **Environment Variables**, add:
   - `RESEND_API_KEY`: from resend.com (API Keys page)
   - `CONTACT_TO_EMAIL`: `madinenimanisankar98@gmail.com`
   - `CONTACT_FROM_EMAIL`: `onboarding@resend.dev` (or your verified domain sender)
5. Click **Deploy**.

Never commit `.env` or `.env.local`. Keys belong only in Vercel's environment variables.

## Not yet included
The admin dashboard, MongoDB storage and Cloudinary uploads from the full spec are the next phase. They need a database connection string and image storage credentials before they can be built and tested.
