# YouTube live discovery for the bundled directory

Set `LIVE_YOUTUBE_API_KEY` in the server environment to a key restricted to YouTube Data API v3. Keep the key out of browser variables. With the key unset there are no discovery requests. When Supabase supplies the directory, use the [enrolled-video monitor](../README.md#monitoring) with its separate credentials.

The initial sources come from first-party links checked on December 12, 2026.

| Source | YouTube reference | Where a live service appears |
| --- | --- | --- |
| [La Luz del Mundo](https://lldm.org/) | [@IglesiaLaLuzdelMundo](https://www.youtube.com/@IglesiaLaLuzdelMundo) | Independent publisher in **Transmisiones**, with no inferred church location |
| [Houston · Central](https://lldmhoustoncentral.org/) | [UC0pWIUTOqVky7m32bOYkwgQ](https://www.youtube.com/channel/UC0pWIUTOqVky7m32bOYkwgQ) | **Transmisiones**, church details and the Houston · Central map pin |

To monitor up to two more approved channels, set `LIVE_YOUTUBE_CHANNELS` to a JSON object mapping existing church slugs to immutable YouTube channel IDs. Verify channel ownership and public playback first. This example shows the format with placeholders.

```json
{"example-church":"UC1234567890123456789012"}
```

On a directory request, the server resolves each channel’s uploads playlist using `channels.list` and inspects its ten newest entries using `playlistItems.list`. A single `videos.list` request checks the candidate IDs. The video must be public, on the expected channel, explicitly live, already started and without an end time. Live links disappear on a failed video check, and an observation expires on the viewer after 135 seconds. The app never turns a channel URL or schedule into a live badge. YouTube may omit an active stream from recent uploads, and regional restrictions or sign-in requirements can still affect playback.

A warm server instance shares concurrent reads, refreshes at most once per minute, caches channel metadata for six hours and respects provider cooldowns. The two default sources use about 4,328 [quota units](https://developers.google.com/youtube/v3/determine_quota_cost) per day of continuous polling on one instance. Cold starts, parallel instances and separate dispatch workers consume additional quota. Monitor usage and configure a suitable API project limit. Discovery runs on demand. To check while viewers are away, configure the [alert dispatcher](alerts.md).
