# البيدر

A standalone Arabic RTL site. The application root is `rebuild/`. It has its own dependencies, media, TanStack routes and Express API. It does not import the previous site's components or configuration.

## Run locally

Use Node 24 with npm. From `rebuild/` run

```powershell
npm ci
npm run build
npm start
```

Open [the site](http://127.0.0.1:4180/) or [the staff sign-in page](http://127.0.0.1:4180/admin). For hot reload use `npm run dev` instead of `npm start`. The server reads injected environment variables first, then local `.env`, then the parent directory's existing `.env`. Do not place credentials in the client or commit them. Media files are already prepared. The optional `npm run media` command regenerates them from the adjacent image and video originals using Sharp and FFmpeg.

## Explore the building

Open [Spaces](http://127.0.0.1:4180/#community) and pull down or tap the **مجسّم البيدر** floor plan. Drag to orbit the model and select a room. Choose **ادخل بزاوية 360°** to enter the room, or close the model to return to the previous view. Selecting an object in the panorama opens its description along the edge. The model illustrates the layout with approximate dimensions. The hall, الخابية and الحصاد link to actual panoramas with guided camera tours. The office and الغرس have descriptions only. In the hall, choose **شاشة العرض** to project community photos.

With the local server running and Chrome installed, run `node scripts/tour-check.mjs` to exercise the model and panoramas on desktop and a reduced-motion mobile viewport. Screenshots go in `.qa/`.

## Service settings

- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are server-only. The service uses the existing workshop, contact, workshop booking and staff tables, staff credential RPCs, capacity trigger, and private workshop-images bucket. It never uses the legacy bookings table.
- `HOST` and `PORT` default to 127.0.0.1 and 4180. Serve the entire Express app on one origin. A static copy of dist alone cannot handle API calls or page metadata. Set `SITE_ORIGIN` to the exact public origin behind a reverse proxy. Use HTTPS and `NODE_ENV=production` in production for Secure cookies.
- Staff sessions expire after eight hours or on server restart. The server rechecks approval and role for every privileged operation. The session store, throttles and write queue are process-local. Run one persistent Node instance. A horizontally scaled or serverless deployment would need a shared session store and rate limiting.
- Existing credentials and approvals remain in Supabase. Signing in loads the staff dashboard, which automatically completes expired workshops using Asia/Jerusalem time. All local forms use the real database unless running the isolated tests.
- Optional `VITE_SENTRY_DSN` enables public React error monitoring at build time. No DSN is bundled by default. No session replay is configured.

## Database consistency

Without changes to the owner database, writes are serialized by one server and the deployed capacity trigger protects against overbooking. Booking and contact updates use separate requests. A network interruption can leave a partial update. Other writers do not participate in the server queue.

For transactional contact and booking writes, review and apply [database/atomic.sql](database/atomic.sql) to the target project, then set `BAYDAR_ATOMIC=1` and restart. Both new RPCs are restricted to service_role. The file is optional and the application never applies it automatically. Retain the existing capacity trigger. Review direct database insert policies separately before public deployment.

## Verification

- `npm test` checks the full-turn tour geometry, Jerusalem schedule cutoffs and both booking implementations against disposable PGlite PostgreSQL databases.
- `npm run journeys` opens headless Chrome against a separate local test server using the production build, synthetic staff credentials and disposable data. It covers pending and approved sign-in, admin permissions, worker removal, password changes, workshop creation, Arabic slug navigation, booking, duplicate rejection, status updates and RTL Excel export. Test credential functions emulate the deployed RPC contract. No live Supabase access is used.
- `npm run preview:check` runs desktop and mobile Chrome against the local server on port 4180. It checks the empty upcoming schedule, audio controls, room markers, wheel scrolling, reduced motion, shared pages and metadata. Change the empty schedule expectation when real upcoming events are added. Screenshots are under the ignored `.qa/` directory.

The office and training room intentionally provide information only. The main hall, student room and kitchen have panoramas. The tour never starts free exploration on scroll alone.
