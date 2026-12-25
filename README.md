# letters

A mobile-first interactive letter experience for Sruthi.

## Run locally
- Node.js 20+
- `npm install`
- Set `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in the environment.
- `npm start`
- Open `http://localhost:3000`

## Deploy on Render
Create a Node **Web Service** from this repository in the separate Render account only.
- Branch: `main`
- Build command: `npm install`
- Start command: `npm start`
- Health check path: `/api/health`
- Required environment variables: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`

Do not connect or deploy this project through the SPIDER-MD Render account.

## Visitor sessions and answers
Each fresh page load begins at the opening scene. Animation progress is held only in that visitor's page; visitors do not share progress or browser state.

When YES or NO is selected, the choice is sent to the server and stored in the Supabase `public.letter_responses` table. The public website can insert a choice but has no permission to read stored responses. No visitor name or email is requested by the form.

## Final screen
The final page uses the supplied screenshot as a design reference, recreated as a responsive SVG. The central wording is replaced with “A question for Sruthi” to preserve the site's wording restriction. The YES and NO controls are real accessible buttons layered over the artwork and record choices in Supabase.
