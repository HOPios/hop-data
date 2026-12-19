# Release record: Hop v1.2.8 (19 December 2026, Perth)

Made by the hop-ship REC step (Legal123 advice 27 Oct 2026, para 3.7(b)-(d)). Screens drawn from the shipped Hop-Web working tree at commit f4d18a7 (tag v1.2.8; index.html SHA-256 3e23ec739540...): headless Chromium, 390x844, light theme, network blocked (outside requests answered 204). Script: 1.2.8\build\rec128.js (from rec127.js).

| Item | Value |
|---|---|
| Version | 1.2.8 |
| Reached TestFlight | 19 Dec 2026 17:11 Perth (09:11 UTC), Codemagic iOS build #68 (commit a6a262e), TestFlight build number 68; "UPLOAD SUCCEEDED with no errors". Codemagic added the build to group HP and created the Beta App Review submission (state WAITING_FOR_REVIEW). |
| Reached Google Play | 19 Dec 2026 17:17 Perth (09:17 UTC), Codemagic Android build #65 (commit 7788efc), **version code 65**; release 1.2.8 on track alpha, status completed. |
| Public release | iOS: Codemagic ios-release build (commit a6a262e) finished green; App Store review submission 06f7985f-1808-4d7f-826e-4770c66631da, state WAITING_FOR_REVIEW, submitted 2026-12-19T09:20:10Z, released automatically on approval. Android: android-release (commit 7788efc) promoted 1.2.8 (65) from alpha to production; the Play track listing shows status "completed" at full rollout. Play Console review state not read by this step (sign-in needed). Both are submitted for review, not shown live. |
| First attempt | Builds #67 (iOS) and #64 (Android) on commits f8fba88 / 9b80884 failed at "Prove the saved-data guard hasn't drifted": the new key hop_maps was not pinned in storage_origin.json. Jason approved pinning it; the failed builds and their .aab were not retried. Nothing from them reached either store. |
| Hop-Web commit | f4d18a7 (index.html, sw.js, passports.js, privacy.html; images.js already identical). 118 commits fast-forwarded in first with Jason's approval (56 HOPios, 62 bots; none touched the five app files). |
| hop-ios-app commit | a6a262e (f8fba88 = www from the 1.2.8 build, MARKETING_VERSION 1.2.8, release_notes.json; a6a262e adds hop_maps to storage_origin.json and re-records its hash) |
| Hop_Android commit | 7788efc (9b80884 = same www, versionName 1.2.8, release_notes.json; 7788efc = the same storage_origin.json change) |
| Tags | v1.2.8 on f4d18a7, a6a262e and 7788efc (none existed) |
| index.html SHA-256 (web, as committed) | 3e23ec739540aec563d6bd772a7c690f8829627a1ac772ab4e2b615eaeb6ef3d (9,733,014 bytes) |
| www/index.html SHA-256 (inside both apps) | ea83d9830a9ce14ad3408bc1438ff5991a63557f22f39c07c9b77ec6fa506115 (9,733,174 bytes) |
| sw.js SHA-256 | 0fdf6e537070b58f98c5aa1745e78551e357fe5fe4c6f8dd6cd563029945a195 |
| privacy.html SHA-256 | 1a9613c84ac5cfc6736bca15b9e07762f57aa61016b93891f23ca3ec1279d510 |
| passports.js SHA-256 | 52e107a3f518106833e450d0146bafe0038f424ef270afa1d2f958577473198b |
| images.js SHA-256 (unchanged) | cf95b9b0169cd3ee5cdcdee4d1caebe7be557968bb5305599236607a0070a52f |
| storage_origin.json SHA-256 (both apps) | a970dcde116b24c9ddc8f275fc768d8cb2f15c02bd1963fccd3f7f721f289d6d (adds hop_maps; 38 keys + 1 IndexedDB database) |
| Legal track and version built in | Track 2, privacy / terms / disclaimer version 6 (was 5 in 1.2.7). |
| Saved-data survival (rule 28) | 1.2.7 wrote 15 localStorage keys plus one attached document in IndexedDB; 1.2.8 opened on the same storage: no key lost, no value changed except hop_legal_seen (privacy/terms/disclaimer 5 to 6; the agreement record agreed_terms 4 / 2026-11-19 kept), the stored document byte-identical (SHA-256 of the stored bytes), trip, Been list and currency favourites all read back, 0 page errors. hop_maps absent: the app uses its default (the phone's own maps app; label "Apple Maps" on iPhone). Script: _scratch\ship128\survive.js. |
| Website | Not deployed from this run (CLOUDFLARE_ACCOUNT_ID not set). The privacy-v6 LIVE zip is waiting for a project chat. |
| Premium | Prices come from the store (RevenueCat). The Premium screens here use canned test prices and a stubbed store plug-in: **no payment**. |

## What blocks use until the person answers
- First launch (fresh install): index.html, function _lgFirstRun (notice "Before you start"; the rest waits until Continue). Proof: the first-launch capture, fresh browser context, showed only the notice before any tap.
- Changed Terms or Disclaimer needing agreement: index.html, function _lgGate (pop-up _lgPopTerms; "If you do not agree" is _lgDisagree). In this release the legal version moved from 5 to 6 but an upgrade from 1.2.7 with an existing agreement showed NO pop-up (upgrade-no-popup capture): the stored version was moved to 6 and the agreement record was kept. This is recorded as observed; it is the same behaviour 1.2.7 showed.
- The I agree and Do not agree captures are the built-in layout opened by calling it directly, not a real notice.

## Screens in this folder
1.2.8_do-not-agree_2026-12-19.png, 1.2.8_first-launch_2026-12-19.png, 1.2.8_i-agree_2026-12-19.png, 1.2.8_subscription-android-demo-no-payment-small-print_2026-12-19.png, 1.2.8_subscription-android-demo-no-payment_2026-12-19.png, 1.2.8_subscription-ios-demo-no-payment-small-print_2026-12-19.png, 1.2.8_subscription-ios-demo-no-payment_2026-12-19.png, 1.2.8_upgrade-no-popup_2026-12-19.png
