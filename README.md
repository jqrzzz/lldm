# Mi Iglesia

Spanish-first directory of LLDM congregations and their existing public broadcasts. The interface follows the supplied prototype with sky-blue glass, gold viewing actions, large Spanish labels and cross-free icons. Mi Iglesia is an independent project.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open the local Next.js URL. With neither database variable set, the directory uses the reviewed public pilot snapshot in [lib/pilot-directory.mjs](lib/pilot-directory.mjs). **Probar la demostración** opens a separate example with map search and a simulated viewing flow. The example cannot launch a broadcast. The app uses bundled Natural Earth geometry in MapLibre and falls back to a searchable list without WebGL.

```sh
npm run research:check
npm test
npm run build
npm start
```

## Research and editorial review

The [feasibility report](research/README.md) explains the public-source and platform checks. The [pilot evidence ledger](research/pilot-evidence.json) tracks unverified leads, starting with National City. The linter checks ledger references, coordinate shape and time-zone names. The ledger is separate from the public database. Review takes place manually against the source and publication criteria in the report.

The initial Supabase migration defines private editorial tables and a single anonymous read-only RPC. With an editor role, use transactions to save a congregation, a current venue, source attribution and accepted field evidence. Record the date each source was retrieved and independently reviewed. The public projection requires the stored value to match accepted evidence, so an edited address, URL or coordinate must be reviewed again.

| Evidence record | Field name | Accepted value |
| --- | --- | --- |
| Congregation | `identity` | JSON object with `name`, `locality`, `region`, `country_code`, and `time_zone` |
| Venue | `address` | Exact public address string |
| Venue | `coordinates` | JSON object with `latitude`, `longitude` and `precision` |
| Public website or viewing destination | `url` | Exact verified HTTPS URL |
| Independent media publisher | `name` | Publisher name string |
| Recurring local service | `schedule` | JSON object with `name`, ISO `weekday`, `time` as HH:MM, `time_zone`, `effective_from` and nullable `effective_until` |

The viewer shows regular local service times when verified. The model also stores exceptions, whose public display is pending. A service time does not set a live badge. Store private invitations outside the directory. A Zoom join URL can only be published with explicit approval from the host and must be safe to display anonymously.

## Supabase and Vercel

Apply the SQL in [the initial migration](supabase/migrations/20261130000100_directory.sql) to a Supabase project using an authorized database migration role. It expects Supabase's `anon` and `authenticated` roles. Keep `mi_iglesia_research` outside PostgREST's exposed schemas. The app reads `public.mi_iglesia_directory()` with the publishable key. Verify that an anonymous client can execute the RPC and cannot read the underlying tables.

For a Vercel Next.js project, use the repository root and configure `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` as server environment variables. Omit both to serve the bundled public pilot. When both are configured, Supabase is authoritative, including when it returns an empty directory. A configured directory rechecks while the viewer is visible, and an already-rendered live badge expires locally even if connectivity is lost.

## Monitoring

The YouTube worker is a separate process. Apply all Supabase migrations to the Mi Iglesia database. Use a Postgres login granted only the `mi_iglesia_monitor` group role and an API key restricted to YouTube Data API v3. Set `MONITOR_DATABASE_URL` and `YOUTUBE_API_KEY` in the worker environment. Run `npm run monitor:youtube` for one check or `npm run monitor:youtube -- --watch` under a process supervisor to check again 60 seconds after each pass. Use a TLS-verified direct or session-pool connection so the worker's advisory lock covers each pass. Keep the worker credentials out of Vercel's viewer project.

Enroll an event with an approved direct YouTube URL such as `https://www.youtube.com/watch?v=VIDEO_ID`, its exact video and channel IDs, and accepted URL evidence. Events with a publicly posted upcoming link can be enrolled before they start. The worker verifies that the matching video is public, that YouTube reports it live, and that it actually started and has no end timestamp. It checks up to 50 IDs per request, skips overlapping runs, and clears a live badge after three minutes without a fresh positive observation. Failed checks clear the affected status earlier and respect the shared database cooldown and provider `Retry-After`. An explicitly ended event remains a recording and leaves the polling list. Check the configured quota before enabling repeat checks on the first real pilot event. Facebook, church websites, and authorized Zoom can have approved viewing links. Live verification on those platforms needs a publisher-authorized signal.

## Current public directory

The bundled snapshot includes **1,376 mapped directory entries in 38 countries and territories** and **428 public viewing destinations**. In **Mapa**, search by church or city, filter by country, and switch to **Lista** to browse without the map. Tap a numbered group to zoom or choose a congregation when pins share a location. Tap a pin to open church details. **Volver** and browser Back restore the map position or return to the same church in the expanded list. **Cómo llegar** uses a published address or location code when a street-level or more precise location is available. [Coverage by country](research/README.md#current-source-coverage)

Honduras contributes all 71 congregations from its national temple directory and a separate congregation in La Jimerita. City and neighborhood pins indicate approximate locations. Mexico contributes 782 congregations from INEGI, the denomination's gallery, OpenStreetMap and local sources. The November 2026 INEGI review covers all 1,232 identified registry leads across the 32 federal entities. The United States has 151 listings, including 32 in Texas, nine in Georgia and five in North Carolina. Its street pins use public address estimates and mapped places of worship. [Honduras temple directory](https://lldmhonduras.org/directorio-templos/) · [Mexico registry review](research/mexico-venue-review.json) · [U.S. coverage](research/README.md#current-source-coverage)

The directory includes 94 congregation Facebook channels, 86 central or regional destinations, and 317 recordings across the directory. Open a church directly with `/?iglesia=national-city` or its own slug, then use **Guardar mi iglesia** to bring it to **Inicio** on that phone. **Ver en vivo** appears on the church's viewing button while a positive observation is fresh. **Ver** shows **En vivo ahora** first, followed by **Canales y enlaces** and a separate **Grabaciones** section. Search by church, city, publisher or recording title. Both National City recordings played signed out on mobile. Its recurring public stream remains in verification. [National City recording](https://www.facebook.com/reel/1309414488028619/) · [Centenario channel](https://www.facebook.com/lldmcentenario/live/)

The saved church card and church details show a photo when a reusable image matches the published venue. Twenty-seven listings have reusable exterior photos, including National City, Orange, Tapachula, Houston · Central and San Salvador · Belén. The photo credits link to the original and its license. The display works with the bundled snapshot and with Supabase records that cite the same venue source. [Photo records](lib/directory-data/church-photos.mjs)

Use the [worldwide discovery queue](research/worldwide-queue.json) to track gaps and candidates, including National City playback. The denomination's Casas de Oración gallery lists a selection of venues. The research lint checks the queue independently from the public records. See the [source review and publication rules](research/README.md#worldwide-expansion) before adding records.

The bundled directory requires no database writes. When configured, the Supabase directory continues to be authoritative. The public Vercel deployment serves the bundled directory. [Mi Iglesia](https://lldm.vercel.app/)
