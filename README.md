# Mi Iglesia

Spanish-first directory of LLDM congregations and their existing public broadcasts. Mi Iglesia is an independent project.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open the local Next.js URL. With neither database variable set, the directory uses the reviewed public pilot snapshot in [lib/pilot-directory.mjs](lib/pilot-directory.mjs). **Probar la demostración** opens a separate example with map search and a simulated viewing flow. The example cannot launch a broadcast. The Leaflet overview uses bundled Natural Earth geometry and works without WebGL. At zoom level 5 and closer, the map requests standard OpenStreetMap tiles for the area in view. Check the [tile usage policy](https://operations.osmfoundation.org/policies/tiles/) before scaling up. No street tiles are prefetched for offline use.

```sh
npm run research:check
npm test
npm run build
npm start
```

## Finding a service

- **Inicio** offers the first currently confirmed service anywhere in the directory, prioritizing a saved church when available. No account or location is required. **En vivo** lists all confirmed services, public channels and recordings. Tap a star to keep a channel on this phone. Supported YouTube and Facebook videos load a player on a tap, with direct links for opening and sharing the public video if playback is restricted. The external YouTube search opens a query with the live filter. YouTube controls the results.
- **Horarios** shows published Sunday times in the viewer’s time zone, including dates that fall on Saturday or Monday locally. Seven regular services at five churches are listed. Only Houston Central and Phoenix have both schedules and channel links. A nearby service time offers a shortcut from 15 minutes before to 75 minutes after the scheduled start. **Recordarme** downloads a single calendar entry with a ten-minute reminder. Import the file into a calendar and allow notifications there. The entry does not track later schedule changes.
- **Radio LLDM** starts [the station’s audio feed](https://radiolldm.com/) on a tap. The station publishes its stream URL via [its site API](https://radiolldm.com/api/sitio.php). It has independent programming and does not affect live video status.
- **Mapa → En vivo** filters for confirmed public transmissions. Green glowing pins and groups include at least one live church. Tap a green group to choose one of its live churches. **Cerca de mí** requests the phone’s position on demand and shows up to 12 nearest matching churches by straight-line distance. Coordinates stay in memory. Street tiles can reveal the displayed area to the tile provider.
- **Mi Zoom** accepts a meeting ID or an invitation. A saved meeting opens directly from Inicio. Names and links, including embedded Zoom keys, stay in this browser’s local storage. Anyone with access to this profile can use them. On a shared phone, choose **Entrar sin guardar**. Only the meeting host can grant access. Use **Recordarme** and import the downloaded calendar file for a one-time or weekly reminder ten minutes before the chosen local time. The calendar file omits meeting details. Deleting a meeting does not remove previously imported calendar events.
- **Avisos** explains installation and shows the notification options available to this device. On iOS, install from Safari and reopen the home screen icon before adding meetings or subscribing. The service worker provides an offline retry page and never caches viewing links. [A separate map demonstration](https://lldm.vercel.app/?demo=1&vista=mapa) shows a simulated live pin with no external join action.

## Enabling live information and push

The directory works without credentials. On the original Vercel deployment the team can also [confirm a public service](docs/confirmar-servicio.md) through GitHub Actions after the workflow reaches main. That confirmation expires in 25 minutes unless renewed. The app labels these confirmations separately from automatic signals.

An open, visible viewer checks `/api/live` about once a minute when sources are connected. On Sunday mornings and evenings in the viewer’s time zone the viewer checks twice a minute. The server separately handles [Sunday YouTube discovery](docs/youtube-discovery.md) in each source’s time zone. Source verification follows provider limits. A provider may report an event late or restrict playback on some devices.

Add only the monitoring sources you can verify. A public channel may contain past videos even if the page is named “En vivo”. The two YouTube channels linked by [the church](https://lldm.org/) and [Houston Central](https://lldmhoustoncentral.org/) were added as ordinary channel links on December 12, 2026. Their live playback could not be confirmed during that review.

| Feature | Configuration |
| --- | --- |
| Public YouTube discovery for the snapshot | [YouTube Data API key and approved channel mappings](docs/youtube-discovery.md) |
| Public Facebook or Zoom verification | [Participating Page or meeting host authorization](docs/live-providers.md) |
| Supabase with enrolled YouTube events | [Separate worker](#monitoring) |
| Background notifications | [Private Postgres tables, VAPID keys, a protected minute schedule and a live source](docs/alerts.md) |

Private Zoom invitations, saved channels, calendar reminders and the demonstration cannot create public live markers or trigger Web Push. Test delivery on a consenting device before announcing availability.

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

The bundled snapshot includes **1,376 mapped directory entries in 38 countries and territories** and **431 public viewing destinations**. In **Mapa**, search by church or city, filter by country, and switch to **Lista** to browse without the map. Tap a numbered group to zoom or choose a congregation when pins share a location. Tap a pin to open church details. **Volver** and browser Back restore the map position or return to the same church in the expanded list. **Cómo llegar** uses a published address or location code when a street-level or more precise location is available. [Coverage by country](research/README.md#current-source-coverage)

Honduras contributes all 71 congregations from its national temple directory and a separate congregation in La Jimerita. City and neighborhood pins indicate approximate locations. Mexico contributes 782 congregations from INEGI, the denomination's gallery, OpenStreetMap and local sources. The November 2026 INEGI review covers all 1,232 identified registry leads across the 32 federal entities. The United States has 151 listings, including 32 in Texas, nine in Georgia and five in North Carolina. Its street pins use public address estimates and mapped places of worship. [Honduras temple directory](https://lldmhonduras.org/directorio-templos/) · [Mexico registry review](research/mexico-venue-review.json) · [U.S. coverage](research/README.md#current-source-coverage)

The directory includes 94 congregation Facebook channels, two congregation YouTube channels, 87 central or regional destinations, and 317 recordings across the directory. Open a church directly with `/?iglesia=national-city` or its own slug, then use **Guardar mi iglesia** to bring it to **Inicio** on that phone. **Ver en vivo** appears on the church's viewing button while a positive observation is fresh. **Transmisiones** shows **En vivo ahora** first, followed by **Canales y enlaces** and a separate **Grabaciones** section. Search by church, city, publisher or recording title. Both National City recordings played signed out on mobile. Its recurring public stream remains in verification. [Vallejo](https://lldmvallejo.org/) publishes a legacy YouTube channel link without an immutable channel ID. It is listed as a shortcut only. [National City recording](https://www.facebook.com/reel/1309414488028619/) · [Centenario channel](https://www.facebook.com/lldmcentenario/live/)

The saved church card and church details show a photo when a reusable image matches the published venue. Twenty-seven listings have reusable exterior photos, including National City, Orange, Tapachula, Houston · Central and San Salvador · Belén. The photo credits link to the original and its license. The display works with the bundled snapshot and with Supabase records that cite the same venue source. [Photo records](lib/directory-data/church-photos.mjs)

Use the [worldwide discovery queue](research/worldwide-queue.json) to track gaps and candidates, including National City playback. The denomination's Casas de Oración gallery lists a selection of venues. The research lint checks the queue independently from the public records. See the [source review and publication rules](research/README.md#worldwide-expansion) before adding records.

The bundled directory requires no database writes. When configured, the Supabase directory continues to be authoritative. The public Vercel deployment serves the bundled directory. [Mi Iglesia](https://lldm.vercel.app/)
