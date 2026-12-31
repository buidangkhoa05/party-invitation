# Year-End Party Invitation 2027

An animated, Vietnamese Tet-themed invitation card built with React, TypeScript, Vite and Tailwind CSS.
Each tenant has its own event time, venue, logo and background song. The card text is in Vietnamese.

## Run locally

Requires Node.js 22.

```bash
npm ci
npm run dev    # http://localhost:3000
```

| Command         | Purpose                             |
| --------------- | ----------------------------------- |
| `npm run lint`  | Type check                          |
| `npm test`      | Unit tests                          |
| `npm run build` | Production build into `dist/`       |

## URLs

| Path                            | Content                                       |
| ------------------------------- | --------------------------------------------- |
| `/<tenant>/<guest name>`        | Read-only invitation; any guest name is shown |
| `/<tenant>?name=<guest name>`   | Same as above                                 |
| `/admin`                        | Tenant editor (dev server only, password)     |

## Managing tenants

Open `http://localhost:3000/admin`, edit, and press **Lưu** (Save). Changes are written to
`src/data/tenants.json`; commit and push to publish them.

| Field        | When left empty                                    |
| ------------ | -------------------------------------------------- |
| Logo         | The default emblem is used                         |
| Music link   | The default song is used                           |
| Music start  | Second 52 for the default song, 0 for custom songs |

The admin page and its API are not part of the production build. The password is stored as a
one-way scrypt hash in `admin-auth.ts`.

Background music is an off-screen YouTube embed that starts when the guest opens the card.
Note that YouTube's terms require the player to be visible, and some mobile browsers may block
autoplay.

## Year-change story

Opening the card plays an 8-second sequence: a black fire horse (2026) says goodbye and gallops off,
fire sweeps in the new scene and the goats (2027) hop in. Guests can skip it, and it is not played
when the device asks for reduced motion. Timing lives in `src/transition.css` and `src/App.tsx`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which type checks, tests, builds and
deploys to Firebase Hosting (https://buidangkhoa-party-invitation.web.app).

The workflow needs the repository secret
`FIREBASE_SERVICE_ACCOUNT_BUIDANGKHOA_PARTY_INVITATION`.
