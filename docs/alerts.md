# Live alerts for Mi Iglesia

A phone can subscribe to one congregation or to all public broadcasts. The sender reads the same live directory as the viewer. Scheduled times, recordings, the demonstration and private Zoom invitations saved on the phone cannot trigger a notification.

## Enable delivery

1. Serve the app over HTTPS. Configure a source of current public live confirmations as described in the [README](../README.md). Both the bundled directory with live sources and a configured Supabase directory work.
2. Apply [the push migration](../supabase/migrations/20261212000100_push_alerts.sql) once with a migration role in a PostgreSQL database. It works independently of the editorial tables. Provision a dedicated login, for example `alerts_sender`, and grant it the role with `grant mi_iglesia_push to alerts_sender;`. Keep schema `mi_iglesia_alerts` outside PostgREST's exposed schemas.
3. After `npm ci`, run `npx web-push generate-vapid-keys --json` once in a secure terminal. Keep the same pair across deployments. Changing keys requires devices to subscribe again.
4. Set the following **server** environment variables for the viewer and redeploy. Keep separate secrets, database and schedules for test environments.

| Variable | Value |
| --- | --- |
| `ALERT_DATABASE_URL` | TLS-verified PostgreSQL connection URL for the limited login, including its database and password |
| `VAPID_PUBLIC_KEY` | Generated `publicKey` |
| `VAPID_PRIVATE_KEY` | Generated `privateKey` |
| `VAPID_SUBJECT` | A working contact such as `mailto:admin@example.org` or an HTTPS contact page |
| `CRON_SECRET` | A random secret generated with `openssl rand -hex 32` or equivalent |

5. Schedule a GET or POST to `/api/alerts/send` **every minute** with the header `Authorization: Bearer <CRON_SECRET>`. Use a scheduler that keeps secrets private. For Vercel plans that support minute-level jobs, add the following entry to `vercel.json` and deploy it to production. Vercel supplies the authorization header from `CRON_SECRET`. An external scheduler can make the same authenticated request on other plans.

```json
{
  "crons": [
    { "path": "/api/alerts/send", "schedule": "* * * * *" }
  ]
}
```

The schedule is opt-in. Without a scheduler, the server won't send background alerts. This job uses the current directory, so keep any separate live verification worker running. A periodic check can miss broadcasts shorter than the interval.

## Verify

* `GET /api/alerts` returns only the public key, or `null` when server configuration is incomplete. The first subscription write checks the database. The send route rejects requests without its bearer credential with HTTP 401. A successful run returns counts for `sent`, `removed` and `failed`. These count provider acceptance, expired subscriptions and failed sends respectively. Monitor nonzero failures and HTTP 503 responses.
* On iPhone or iPad with iOS/iPadOS 16.4 or later, use Safari's **Share → Add to Home Screen**, then launch Mi Iglesia from its icon. In a supported browser, opt in from the alerts control. Device notification settings must permit delivery. The first check can alert for an already active service. Test with an approved public stream and a consenting device. Tapping an alert opens the church or the list of live broadcasts, where the current status is checked again.
* `node --test tests/push.test.mjs` exercises delivery with an in-memory PostgreSQL database, generated keys and a simulated provider. It sends no notifications to real devices.

## Privacy and operations

The server stores an endpoint, encryption keys, optional browser expiry, and an optional church slug. Subscribers should know that a church name may appear on a lock screen. Treat all subscription data as sensitive and restrict backups and access. Avoid logging request bodies. Rate-limit subscription changes at the hosting edge if the public endpoint attracts abuse.

Each run claims up to 48 eligible devices and groups simultaneous services into one alert per device. Further devices are eligible on the next run while services are live. A failed attempt becomes eligible for retry after its lease expires. A successful send suppresses repeats for that church and URL until three minutes after the last verified window closes. The sender limits each push to the remaining live window or 90 seconds, whichever is shorter.

Disabling alerts removes the matching subscription and its delivery records. The sender also removes browser-expired subscriptions and endpoints retired with HTTP 404 or 410. Expired delivery records are pruned during the scheduled job. No viewing URL, meeting code, password or provider token is sent in a push.
