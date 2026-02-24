# KnowYourself MVP

Minimal local MVP for a personality profile API and landing page.

## Requirements

- Node.js 20+
- npm 10+

## Run locally

```bash
cd mvp
npm install
npm run dev
```

Open http://localhost:3000

## Scripts

- `npm run dev` - start development server
- `npm run build` - production build
- `npm run start` - run production server
- `npm run lint` - lint code

## Routes

- `GET /` - landing page with waitlist form
- `GET /profile/richard_m` - profile page rendering API JSON
- `GET /api/health`
- `GET /api/v1/profile/richard_m`
- `POST /api/waitlist`

## API examples

```bash
curl http://localhost:3000/api/health
```

```bash
curl http://localhost:3000/api/v1/profile/richard_m
```

```bash
curl -X POST http://localhost:3000/api/waitlist \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Example","email":"jane@example.com"}'
```
