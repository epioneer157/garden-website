# Garden Bed Planner website

A single-page landing site with an interactive app preview, a feature-request board, and a private support form.

## Development

Run `npm ci`, `npm test`, and `npm run build`. Run `npm run dev` to view the page locally. Live account, moderation, and support flows require Netlify.

Push testing changes to `dev`. Production uses `main`.

## Netlify setup

1. Connect this GitHub repository and select `main` as the production branch. Enable branch deploys for `dev`. The build and publish settings are in `netlify.toml`.
2. Enable Identity with open registration and email confirmation. Keep automatic confirmation off. If testing account links on a preview, verify where Netlify sends confirmation and recovery links before opening the preview to testers.
3. Set `GARDEN_REVIEWER_EMAIL` in the Netlify Functions environment to the owner’s email (use the same address as PillPal moderation if desired), then deploy. Register or invite that address and confirm it. Visit `/?review=1` on the site or use **Review requests** while signed in.
4. Enable Netlify Forms detection and deploy. The private form appears as `garden-support`. Configure a form email notification to the support inbox if you want messages delivered by email.

The board starts empty. A submitted idea stays in the private queue until the reviewer approves it. The public board ranks approved requests by vote count. Each verified account can vote once per request. Preview feedback uses an isolated store per deploy. Support messages are private Netlify Forms submissions.

## Preview verification

1. Register and confirm a regular account on the preview. Submit an idea and confirm it stays off the public board.
2. Verify a regular account cannot open the review queue, then sign in with the reviewer account. Approve one request and reject another.
3. Sign in as a regular user, vote for the approved request, and confirm the count stays the same after retrying.
4. Send a sample support message and verify it appears under **Forms** in Netlify.
