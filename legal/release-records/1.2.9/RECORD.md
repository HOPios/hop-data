# Release record: Hop v1.2.9 (21 December 2026, Perth)

Made by the hop-ship REC step (Legal123 advice 27 Oct 2026, para 3.7(b)-(d)). Screens drawn from the shipped Hop-Web working tree at commit c7b94de (tag v1.2.9; index.html SHA-256 16852b31777c...): headless Chromium, 390x844, light theme, network blocked (outside requests answered 204). Script: 1.2.9\build\rec129.js (from rec128.js).

| Item | Value |
|---|---|
| Version | 1.2.9 |
| Reached TestFlight | 21 Dec 2026, Codemagic iOS build finished 21:38 Perth (13:38 UTC), commit 346155e, **TestFlight build 69**; "UPLOAD SUCCEEDED with no errors". Added to group HP; Beta App Review submission created (WAITING_FOR_REVIEW). |
| Reached Google Play | 21 Dec 2026, Codemagic Android build finished 21:46 Perth (13:46 UTC), commit bd3a184, **version code 66**; published to track alpha. |
| Public release | iOS: ios-release finished 21:54 Perth; App Store review submission 2b35a895-7e51-41ab-bdea-be80a6641a23, WAITING_FOR_REVIEW (submitted 2026-12-21T13:54:02Z), released automatically on approval. Android: android-release finished 22:02 Perth; 1.2.9 (66) promoted to production, status "completed", full rollout. Play Console review state not read (sign-in needed). Both are submitted for review, not shown live. |
| Hop-Web commit | c7b94de (5 bot commits fast-forwarded first with Jason's approval) |
| hop-ios-app commit | 346155e |
| Hop_Android commit | bd3a184 |
| Tags | v1.2.9 on c7b94de, 346155e, bd3a184 |
| index.html SHA-256 (web, as committed) | 16852b31777cca38f9507b4e051c2d339e911c341b2c03faeedff8f583f5f9af |
| www/index.html SHA-256 (inside both apps) | aa861dab6db719f44227f764cf1a5a69ce4065278133ab18892e06443f026f37 |
| sw.js SHA-256 | 2c633116c49d808e1394855b0486d5806d477dd4b7196582c1f660713ce6d6bf |
| privacy.html SHA-256 | 4e3a8b3ef27ad87aceb3bf8ddbf1a083231ad1201c1c1fd11bf1ffad062c86bb |
| passports.js SHA-256 | 52e107a3f518106833e450d0146bafe0038f424ef270afa1d2f958577473198b |
| images.js SHA-256 (unchanged) | cf95b9b0169cd3ee5cdcdee4d1caebe7be557968bb5305599236607a0070a52f |
| storage_origin.json SHA-256 (both apps) | bc38d3d80f3be25842bc235fa396522f12d9c8ad9d466620c2e24a2e3f13b710 (41 keys + 1 IndexedDB database) |
| Legal track and version built in | Track 2, privacy / terms / disclaimer version 7, applying from 22 December 2026 (privacy text changed; change flag minor, not significant) |
| Saved-data survival (rule 28) | 1.2.8 data opened by 1.2.9: no key lost, no value changed except hop_legal_seen 6 to 7 (agreement record kept). Script 1.2.9\build\rt\survive129.js. |
| Status at ship | PARTIAL, shipped on Jason's instruction of 21 Dec 2026: Apple's text reader not run here; real-phone checks to follow on TestFlight. |
| Premium | Prices come from the store (RevenueCat). The Premium screens here use canned test prices and a stubbed store plug-in: **no payment**. |

## What blocks use until the person answers
- First launch (fresh install): index.html, function _lgFirstRun (notice "Before you start"; the rest waits until Continue). Proof: the first-launch capture, fresh browser context, showed only the notice before any tap.
- Changed Terms or Disclaimer needing agreement: index.html, function _lgGate (pop-up _lgPopTerms; "If you do not agree" is _lgDisagree). The legal version moved 6 to 7; an upgrade with an existing agreement showed NO pop-up (upgrade-no-popup capture) and the agreement record was kept.
- The I agree and Do not agree captures are the built-in layout opened by calling it directly, not a real notice.

## Screens in this folder
1.2.9_first-launch, 1.2.9_upgrade-no-popup, 1.2.9_i-agree, 1.2.9_do-not-agree, 1.2.9_subscription (ios and android, each with its small print); all dated 2026-12-21.
