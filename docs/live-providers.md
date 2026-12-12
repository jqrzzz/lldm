# Verify live services from participating churches

This optional Next.js integration works with the bundled directory and with Supabase. It checks only churches whose operators have approved public viewing and provided API access. It never signs in as a viewer or joins a meeting. The bundled directory alone includes recordings and channels, with no live signals.

## Enroll a public source

1. Confirm the congregation, its directory slug, ownership of the Page or meeting, and permission to display it publicly. Test the public route on a signed-out phone during an actual service. Keep the approval and test record with the editorial team.
2. Set `LIVE_PROVIDERS` as a **server-only secret** for the intended deployment. Store a JSON array on one line, using the fields below. Omit any entries you cannot verify. Never commit the contents or expose them through `NEXT_PUBLIC_`. Restart or redeploy after changes.
3. With the host, test a service starting and ending. Visit `/?iglesia=the-church-slug`, check the map, and open the service from the viewing screen. Verify the badge disappears after the service and that revoking the credential stops the signal. Revoke access and remove the entry when publication permission ends.

The following are placeholders. Only set `publicApproved` to true after the host has granted permission for anonymous directory publication.

```json
[
  {
    "provider": "facebook",
    "slug": "the-church-slug",
    "publicApproved": true,
    "pageId": "NUMERIC_PAGE_ID",
    "pageToken": "AUTHORIZED_PAGE_ACCESS_TOKEN"
  },
  {
    "provider": "zoom",
    "slug": "the-church-slug",
    "publicApproved": true,
    "joinUrl": "https://zoom.us/j/PUBLIC_MEETING_ID",
    "accountId": "ACCOUNT_ID",
    "clientId": "CLIENT_ID",
    "clientSecret": "CLIENT_SECRET",
    "hostId": "ZOOM_HOST_USER_ID"
  }
]
```

### Facebook

Use a Page access token authorized by the church. Verify your app can read the Page's own live videos, including publication and privacy fields, on Graph API v24.0. Confirm current Page permissions and app review requirements with Meta. Only enroll a Page whose public live videos are approved for this congregation. A shared regional Page cannot identify the physical location of a broadcast.

The server queries the [Page live video edge](https://github.com/facebook/facebook-python-business-sdk/blob/main/facebook_business/adobjects/page.py) with `source=owner` and `broadcast_status=["LIVE"]`. It checks the [response status](https://github.com/facebook/facebook-python-business-sdk/blob/main/facebook_business/adobjects/livevideo.py) for `LIVE_NOW`, the Page owner, an actual start time, a matching video permalink and a published [video](https://github.com/facebook/facebook-python-business-sdk/blob/main/facebook_business/adobjects/advideo.py) with `EVERYONE` privacy and no targeting. The public link is constructed from numeric Page and video IDs. If required fields are unavailable for the account or API version, the page gets no live badge. Facebook can still restrict playback by device or region.

### Zoom

Use a dedicated, openly advertised meeting for public services. Obtain explicit host approval for the exact credential-free `https://zoom.us/j/…` link or a matching Zoom subdomain. Exclude personal rooms, private invitations and meetings also used for private gatherings. For a family invitation, use the app's private Zoom shortcut on that device.

The participating account administrator creates a [Server-to-Server OAuth app](https://developers.zoom.us/docs/internal-apps/s2s-oauth/) with the minimum scope for [Get a meeting](https://developers.zoom.us/docs/api/meetings/), currently `meeting:read:meeting:admin`. Enter the host's Zoom user ID, account ID and OAuth client credentials in the server secret. The server checks the exact meeting ID, host, `started` status and explicit non-private setting. It rejects identified personal rooms. The only published URL is the preapproved public route. Returned invitation URLs, host links, contact information and passcodes stay out of the directory. A waiting room, passcode or registration may still apply.

## Freshness and coverage

- The server adds a verified destination only while a service is live. Existing channels and recordings stay available, and an ended recording cannot be reactivated by the same URL. Unavailable or empty directories stay unavailable or empty.
- Each server instance shares one check per source per minute across readers. Provider calls run concurrently with a four-second budget per source. A failed check clears its prior signal on refresh. HTTP errors trigger cooldowns that respect `Retry-After`. The positive result expires on the viewer after 135 seconds without a fresh observation.
- Invalid entries and repeated Page or Zoom meeting IDs are skipped. Arrays longer than 12 entries are rejected. Caches and cooldowns are in memory. Multiple server instances or cold starts can issue additional requests. Check provider quotas before scaling.
- An open app and the [scheduled push dispatcher](alerts.md) both load fresh data. A scheduler is necessary for background alerts when nobody is viewing the site. No caller means no polling.
- Run `node --test tests/live-providers.test.mjs` for simulated provider responses. Actual account access, API field availability and signed-out playback need a check with each participating church.
