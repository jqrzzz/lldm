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

## Discovery and verification

On a directory request, the server resolves each channel’s uploads playlist using `channels.list` and inspects its ten newest entries using `playlistItems.list`. Some active services do not appear in this list.

On Sundays from **09:00 to noon** and **16:30 to 18:30** in each church’s time zone, the server also requests up to two videos from `search.list` with the approved `channelId`, `type=video` and `eventType=live`. The general publisher uses Mexico City time. Churches without a valid time zone use playlist discovery only. These windows control API use. A scheduled service alone never creates a live badge or an alert.

One `videos.list` request checks all candidate IDs on each poll, including IDs from cached search results. The video must be public, on the expected channel, explicitly live, already started and without an end time. Live links disappear on a failed video check, and an observation expires on the viewer after 135 seconds. A warm process can keep checking IDs from the last Sunday search for up to an hour from the start of that interval. Regional restrictions, sign-in requirements and YouTube indexing delays can still affect coverage.

## Timing and quota

A warm server process shares concurrent reads, refreshes at most once per minute and respects provider cooldowns. Next.js caches channel metadata for six hours and playlist entries for one minute. The Next.js Data Cache also shares search candidates and empty results by approved channel ID and time interval. The actual video verification bypasses these caches.

With two channels, each Sunday search interval lasts ten minutes. With three or four channels, it lasts twenty minutes. This budgets up to 60 searches for a full Sunday per shared cache. A new service may take at least one interval to appear if it is missing from uploads. The two default sources use about 4,328 general [quota units](https://developers.google.com/youtube/v3/determine_quota_cost) per day of continuous polling on one instance. Verify the project's separate search allowance. Cold starts, cache misses, simultaneous workers and regions can increase actual API use. Monitor usage and configure a suitable project limit.

Discovery runs on demand. To check while viewers are away, configure the [alert dispatcher](alerts.md).
