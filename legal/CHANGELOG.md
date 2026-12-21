# Hop legal text: changelog

One line per published version of each track: number, the date it applies from, the change flags, the summary, and the file's SHA-256. Nothing in `legal/archive/` is ever edited or deleted.

## Track 1 (v1.1.76 and every build up to the Premium build)

| Version | Applies from | Privacy | Terms | Disclaimer | Summary | SHA-256 of legal/archive/t1-v{N}-{date}.json |
|---|---|---|---|---|---|---|
| 1 | 2026-10-17 | minor | minor | minor | (none: first version, built into Hop 1.1.76) | `07a9dd7d8ab1279f17cc57e03da3346276e17b0aa33e62c58cd7f098fba9bf14` (t1-v1-2026-10-17.json) |
| 2 | 2026-10-28 | significant | none | none | Hop can now send you trip notifications. They are made on your phone from the same daily data; nothing about you or your trips is sent to Hop. | `0c16bcbe961ef4b6e592a4ee916db455fd304a71591e1b7259b9377281def171` (t1-v2-2026-10-28.json) |
| 3 | 2026-11-06 | minor | none | none | (none: no pop-up; the privacy text gains the paragraphs about photo requests to Cloudflare and Premium photos saved on the phone) | `03b23799643462b4ce3ff4a29786fcc908447545b2e530f85a4edfc79ea0a7ff` (t1-v3-2026-11-06.json) |

## Track 2 (the Premium build, 1.1.90 and after)

| Version | Applies from | Privacy | Terms | Disclaimer | Summary | SHA-256 of legal/archive/t2-v{N}-{date}.json |
|---|---|---|---|---|---|---|
| 1 | 2026-11-12 (v2 history entry carries 2026-11-17, so the archive file is dated 2026-11-17) | significant | material | material | (first version of track 2, built into Hop 1.1.90; the file was never published to hop-data: this copy is taken from the built-in text) | `6d4e18ca56de2c23d5bd832ec4dfcef4dc7317f6bbc05dd4d466485b91ffff93` (t2-v1-2026-11-17.json) |
| 2 | 2026-11-17 | significant | minor | minor | The Purchases section now also lists what RevenueCat receives with each request: your app store’s country and basic details about your phone. | `551fdfe553303c345ff99b26b81254c96edad10e94c0bb05835ddeb3c7b28b30` (t2-v2-2026-11-17.json) |
| 3 | 2026-11-19 | significant | minor | minor | We now count, anonymously, which parts of Hop are used (from Hop 1.2.2). No ID, and you can turn it off in Settings, under Legal. | `66354f0b1c88168b7548e5ea82ccfd4eb10ae3b1bbee04504c92d4039452f68b` (t2-v3-2026-11-19.json) |
| 4 | 2026-11-20 | minor | minor | minor | Hop 1.2.3 counts a few more things: places opened from the Check tab or the destination of the day, official links tapped, trips created and stops added, whether Auto-fill worked, Redeem code taps, places marked as visited, whether Hop was opened offline, and downloads that fail. Still no ID, and you can turn counting off in Settings. | `2fea38e83b06083f99dc358d658b4c3ffb943185ae6cabc28ec9a6162bb74dc0` (t2-v4-2026-11-20.json) |
| 5 | 2026-12-05 | minor | minor | minor | Hop 1.2.5 can keep passport expiry dates, a second passport, visa reminders and Schengen stays on your phone. None of it is sent to us. It also downloads three more public data files. | `48fa8aa25d48a5ebc1a38be7b8ebc1bdd069e10a707e2114a87b6bb08c7821ae` (t2-v5-2026-12-05.json) |
| 6 | 2026-12-19 | minor | minor | minor | Hop 1.2.8 counts a few more things: how often Map, Look up and Get are tapped in guides, with the destination and the guide section only, and which passport is chosen. Map, Look up and Get open your maps app, Google Search, the App Store or Google Play, and Hop passes on only the name you tapped and its country. Still no ID, and you can turn counting off in Settings. | `b93b9219cb4af42c8fd85ccdc578e31ba44d4cd55407eaa64e2c4c60f7470ead` (t2-v6-2026-12-19.json) |
| 7 | 2026-12-22 | minor | minor | minor | Hop 1.2.9: live data files now come from Hop’s own website and are signed and checked before use, opening a rate chart asks Frankfurter for past exchange rates, and a new Automated decisions section says what Hop does automatically. | `4bd1f56fc3120565bfee0932028e3744a1439ece71d68cb0b700f1d634b92038` (t2-v7-2026-12-22.json) |
