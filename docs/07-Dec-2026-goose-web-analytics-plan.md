<!--
Author: GPT-6 / Codex
Date: 07-Dec-2026
PURPOSE: Record the free readership measurement and its production routing.
SRP/DRY check: Pass. Cloudflare owns collection and reporting, and the host owns page scope.
-->

# Loose Goose readership analytics

Use free Cloudflare Web Analytics to measure visits, page views, and referrers for the public newspaper. Cloudflare manages DNS for `arc.markbarney.net`. The DNS-only record sends traffic to the origin, so install Cloudflare's manual beacon for the hostname.

1. Register `arc.markbarney.net` for manual collection in the existing Cloudflare account.
2. Include the vendor beacon on production `/news` HTML. Start a new document when navigation crosses the newspaper boundary so the beacon runs for the newspaper and reports its in-app story changes.
3. Verify the HTML scope, entry and exit navigation, and article view reporting. Record the rollout in the changelog.

The [Web Analytics dashboard](https://dash.cloudflare.com/?to=/:account/web-analytics) shows `arc.markbarney.net` views. Use Top pages for individual stories and Referrers for traffic sources. Counts start at installation.
