# Release record: Hop v1.2.6 (11 December 2026, Perth)

Made by the hop-ship REC step (Legal123 advice 27 Oct 2026, para 3.7(b)-(d)). Screens drawn from the shipped Hop-Web working tree at commit e329df4 (tag v1.2.6; index.html SHA-256 69e066865176...): headless Chromium, 390x844, light theme, network blocked (outside requests answered 204).

| Item | Value |
|---|---|
| Version | 1.2.6 |
| Reached TestFlight | 11 Dec 2026 10:31 Perth (02:31 UTC), Codemagic iOS build #65 (commit d677ae8); "UPLOAD SUCCEEDED with no errors". Codemagic added the build to group HP and created the Beta App Review submission. |
| Reached Google Play | 11 Dec 2026 10:36 Perth (02:36 UTC), Codemagic Android build #62 (commit cebdc06), **version code 62**; "Successfully published App Bundle to Google Play track alpha". |
| App Store review / Play Production | Not submitted by this step. |
| Hop-Web commit | e329df4 (index.html, sw.js). 92 commits were fast-forwarded in first with Jason's approval (55 HOPios, 29 hop-entry-recheck-bot, 6 hop-advisory-bot, 1 hop-home-runner, 1 hop-visa-watch-bot; data/, tools/ and one workflow file; none of the shipped files). |
| hop-ios-app commit | d677ae8 (MARKETING_VERSION 1.2.6, www from the 1.2.6 build, storage keys hop_forms and hop_nfpass pinned) |
| Hop_Android commit | cebdc06 (versionName 1.2.6, same www and keys) |
| Tags | v1.2.6 on all three (none existed) |
| index.html SHA-256 (web, as committed) | 69e0668651765ef8121184afd1ed1c1376685d8eae97c37920d181daacf1ea9c (9,501,864 bytes) |
| www/index.html SHA-256 (inside both apps) | 329804aa051fe52fc66c3751e135820dd8d2a764d145106389383d94053a00ec (9,502,024 bytes) |
| sw.js SHA-256 | 7b11f29cd8ba3d5a2f374502dd712e7c8a0f1efed80a019c4c31c67584a0bb5a |
| privacy.html SHA-256 (unchanged from 1.2.5) | 8d2d68a6a18d1e81515ffa1682851e6fcbaa1a07272c3018aa49222e67370382 |
| passports.js / images.js SHA-256 (unchanged) | 3d6d54ab0c782d4a6a2fd80fa5a839cbb5b22ac1cbc930672bd28202616dc3a6 / cf95b9b0169cd3ee5cdcdee4d1caebe7be557968bb5305599236607a0070a52f |
| Legal track and version built in | Track 2, version 5, unchanged from 1.2.5. hop-data legal/track-2.json SHA-256 48fa8aa25d48a5ebc1a38be7b8ebc1bdd069e10a707e2114a87b6bb08c7821ae. |
| Website | No website page changed in this release. |
| Premium | Prices come from the store (RevenueCat). The Premium screens here use canned test prices and a stubbed store plug-in: **no payment**. |
| What changed | A "before you arrive" list per stop with ticks (visa and arrival or health forms), forms on the Check page, tidier stop cards, a Premium passport expiry reminder, fixes (second passport pick, iPhone Settings alignment, Schengen count), data refresh. 87 form sites added to the network list; they open only when the user taps "Open". Form ticks stay on the phone and are not in Back up trips. |

## What blocks use until the person answers
- First launch (fresh install): index.html, function _lgFirstRun (notice "Before you start"; the rest waits until Continue). Proof: the first-launch capture, fresh browser context, showed only the notice before any tap.
- Changed Terms or Disclaimer needing agreement: index.html, function _lgGate (pop-up _lgPopTerms; "If you do not agree" is _lgDisagree). No legal change in this release: an upgrade from 1.2.5 showed no pop-up (upgrade-no-popup capture).
- The I agree and Do not agree captures are the built-in layout opened by calling it directly, not a real notice.

## Screens in this folder
1.2.6_do-not-agree_2026-12-11.png, 1.2.6_first-launch_2026-12-11.png, 1.2.6_i-agree_2026-12-11.png, 1.2.6_subscription-android-demo-no-payment-small-print_2026-12-11.png, 1.2.6_subscription-android-demo-no-payment_2026-12-11.png, 1.2.6_subscription-ios-demo-no-payment-small-print_2026-12-11.png, 1.2.6_subscription-ios-demo-no-payment_2026-12-11.png, 1.2.6_upgrade-no-popup_2026-12-11.png
