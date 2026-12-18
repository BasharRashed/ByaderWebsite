# Al-Baydar V2

An Arabic, right-to-left community website with the original Al-Baydar media and interactive panorama tour.

Run locally with Node.js 24 and npm.

    npm ci
    npm run dev

The workshop listings, bookings and staff pages use the existing Supabase project. Local server credentials belong in the ignored .env.local file. Booking submissions and staff changes affect that project.

    npm run build
    npx tsc --noEmit
    npx vitest run
