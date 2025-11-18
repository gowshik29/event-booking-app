# Event Booking Client

This is the Vite/React front-end for the Event Booking platform. It consumes the Express API located in `../server`.

## Scripts

```bash
npm install        # install deps
npm run dev        # start Vite dev server
npm run build      # production build (outputs to dist/)
npm run preview    # preview the production build
```

## Environment

Create `client/.env` and point it to your deployed API (defaults to localhost in `.env.example`):

```
VITE_API_URL=http://localhost:4000/api
```

## Deployment

After running `npm run build`, deploy the `dist/` folder to Netlify, Vercel, or any static host and be sure to set `VITE_API_URL` to the live API URL.
