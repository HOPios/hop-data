# Release record: Hop v1.2.5 (5 December 2026, Perth)

Made by the hop-ship REC step (Legal123 advice 27 Oct 2026, para 3.7(b)-(d)). Screens drawn from the shipped Hop-Web working tree at commit 22211bd (tag v1.2.5; index.html SHA-256 b4bea80426e1...): headless Chromium, 390x844, light theme, network blocked (outside requests answered 204).

| Item | Value |
|---|---|
| Version | 1.2.5 |
| Reached TestFlight | 5 Dec 2026 10:25 Perth (02:25 UTC), Codemagic iOS build #64 (commit 5c5d020), about 5 min; "UPLOAD SUCCEEDED with no errors". Codemagic added the build to group HP and created the Beta App Review submission. |
| Reached Google Play | 5 Dec 2026 10:31 Perth (02:31 UTC), Codemagic Android build #61 (commit 345df4e), **version code 61**; "Successfully published App Bundle to Google Play track alpha". |
| App Store review / Play Production | Not submitted by this step. |
| Hop-Web commit | 22211bd (index.html, sw.js, privacy.html). 118 commits were fast-forwarded in first with Jason's approval (64 HOPios, 11 Jason, 29 hop-entry-recheck-bot, 12 hop-advisory-bot, 1 hop-home-runner, 1 hop-visa-watch-bot; tools/, data/ and one workflow file; none of the shipped files). |
| hop-ios-app commit | 5c5d020 (MARKETING_VERSION 1.2.5, www from the 1.2.5 build, five new storage keys pinned) |
| Hop_Android commit | 345df4e (versionName 1.2.5, www from the 1.2.5 build, five new storage keys pinned) |
| Tags | v1.2.5 on all three (none existed) |
| index.html SHA-256 (web, as committed) | b4bea80426e104dbf0918743492b46b0fd1399196bc17185c944f0c449ba7b03 (9,232,301 bytes) |
| www/index.html SHA-256 (inside both apps) | 6b145a007995ae76b0fa6f5c3292651f18cef64c57043952012ac303b5529715 (9,232,461 bytes) |
| sw.js SHA-256 | 23a17024cfd6ff520b700534694406eccca2105ee2ca70375bce6aee6b5ef382 |
| privacy.html SHA-256 | 8d2d68a6a18d1e81515ffa1682851e6fcbaa1a07272c3018aa49222e67370382 |
| passports.js / images.js SHA-256 (unchanged) | 3d6d54ab0c782d4a6a2fd80fa5a839cbb5b22ac1cbc930672bd28202616dc3a6 / cf95b9b0169cd3ee5cdcdee4d1caebe7be557968bb5305599236607a0070a52f |
| Legal track and version built in | Track 2, version 5, applying from 5 December 2026 (privacy, terms and disclaimer lines; changes marked minor). hop-data legal/track-2.json SHA-256 48fa8aa25d48a5ebc1a38be7b8ebc1bdd069e10a707e2114a87b6bb08c7821ae, published in hop-data commit 2f36adc. |
| Website | NOT deployed by this run (Jason, 5 Dec). A project chat uploads HopTravelApp-site-LIVE-B9-2026-12-05-privacy-v5.zip, SHA-256 90afd1fd9286547be953643e7a5d9da6b43242ce5c093c1de9cbdf45b039c839. Until then hoptravelapp.com still shows privacy version 4. |
| Premium | Prices come from the store (RevenueCat). The Premium screens here use canned test prices and a stubbed store plug-in: **no payment**. |
| What changed | Premium additions: passport expiry checks, a second passport, visa reminders, a Schengen day calculator and a Power card in guides. Privacy version 5 says what these keep on the phone and what a Back up trips file holds. New downloads from hop-data premium/ (8 addresses on the two hosts already used). |

## What blocks use until the person answers
- First launch (fresh install): index.html, function _lgFirstRun (notice "Before you start"; the rest waits until Continue). Proof: the first-launch capture, fresh browser context, showed only the notice before any tap.
- Changed Terms or Disclaimer needing agreement: index.html, function _lgGate (pop-up _lgPopTerms; "If you do not agree" is _lgDisagree). Version 5 is minor: an upgrade from version 4 showed no pop-up (upgrade-no-popup capture).
- The I agree and Do not agree captures are the built-in layout opened by calling it directly, not a real notice. With no summary it shows a stray ", " after the date; the 1.2.4 record shows the same.

## Screens in this folder
1.2.5_do-not-agree_2026-12-05.png, 1.2.5_first-launch_2026-12-05.png, 1.2.5_i-agree_2026-12-05.png, 1.2.5_subscription-android-demo-no-payment-small-print_2026-12-05.png, 1.2.5_subscription-android-demo-no-payment_2026-12-05.png, 1.2.5_subscription-ios-demo-no-payment-small-print_2026-12-05.png, 1.2.5_subscription-ios-demo-no-payment_2026-12-05.png, 1.2.5_upgrade-no-popup_2026-12-05.png
