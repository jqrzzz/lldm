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

The YouTube worker is a separate command. Run it with a Postgres login granted only the `mi_iglesia_monitor` group role and an API key restricted to YouTube Data API v3. Set `MONITOR_DATABASE_URL` and `YOUTUBE_API_KEY` in the worker environment and run `npm run monitor:youtube`. The connection must use verified TLS on a hosted database. Use a direct or session-pool connection so the worker's advisory lock covers the full run. Keep the worker credentials out of Vercel's viewer project.

A watch target must be publicly approved and use a direct YouTube watch URL with the exact video and channel IDs. The worker checks up to 50 IDs per request, skips overlapping runs, and expires observations after three minutes. On provider failure it records unknown for affected targets. If running on a schedule, choose a cadence below the expiry window based on verified quota and let the worker honor the shared database cooldown and any longer `Retry-After` advertised by YouTube. Enable the worker on a real pilot target after an end-to-end public viewing check. Facebook, independent websites, and authorized Zoom are supported as approved viewing links and have no automatic monitoring adapter in this pilot.

## Current public directory

The bundled snapshot includes **1,367 mapped directory entries in 38 countries and territories** and **420 public viewing destinations**. In **Mapa**, search by church or city, filter by country, and switch to **Lista** to browse without the map. Tap a numbered group to zoom or choose a congregation when pins share a location. Tap a pin to open church details. **Volver** restores the map position or returns to the same church in the expanded list. The controls below the map zoom and recenter on the matching pins. Detail pages can center the map on a single entry. **Cómo llegar** uses a published address or location code when a street-level or more precise location is available. [Coverage by country](research/README.md#current-source-coverage)

Honduras contributes all 71 congregations from its national temple directory and a separate congregation in La Jimerita. City and neighborhood pins indicate approximate locations. Mexico contributes 782 congregations from INEGI, the denomination's gallery, OpenStreetMap and local sources. The November 2026 INEGI review covers all 1,232 identified registry leads across the 32 federal entities. The United States has 151 listings, including 32 in Texas, nine in Georgia and five in North Carolina. Its street pins use public address estimates and mapped places of worship. [Honduras temple directory](https://lldmhonduras.org/directorio-templos/) · [Mexico registry review](research/mexico-venue-review.json) · [U.S. coverage](research/README.md#current-source-coverage)

The directory includes 93 congregation Facebook channels and 84 central or regional destinations. The 311 recordings include congregation, regional and central recordings. **Ver** brings the saved congregation to the top of the church list after verified live links. Search by church, city or publisher, and browse regional channels and recordings under **Canales y archivos**. The detail page shows each church’s additional links. The recordings played in signed-out mobile checks when they were reviewed. National City's May 2026 recording opens from the default congregation card. Sources, coordinate precision and review dates are stored with the records. [Tenerife recording](https://www.facebook.com/100065016453471/videos/lldm/1459910949398978/) · [National City recording](https://www.facebook.com/reel/1309414488028619/)

The saved church card and church details show a photo when a reusable image matches the published venue. Twenty-seven listings have reusable exterior photos, including National City, Orange, Tapachula, Houston · Central and San Salvador · Belén. The photo credits link to the original and its license. The display works with the bundled snapshot and with Supabase records that cite the same venue source. [Photo records](lib/directory-data/church-photos.mjs)

Use the [worldwide discovery queue](research/worldwide-queue.json) to track gaps and candidates, including National City playback. The denomination's Casas de Oración gallery lists a selection of venues. The research lint checks the queue independently from the public records. See the [source review and publication rules](research/README.md#worldwide-expansion) before adding records.

The bundled directory requires no database writes. When configured, the Supabase directory continues to be authoritative. A hosted Supabase project and an updated Vercel deployment still require verification.
