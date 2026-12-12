# Release record: Hop v1.2.7 (13 December 2026, Perth)

Made by the hop-ship REC step (Legal123 advice 27 Oct 2026, para 3.7(b)-(d)). Screens drawn from the shipped Hop-Web working tree at commit 55eab9e (tag v1.2.7; index.html SHA-256 cb66d2124d40...): headless Chromium, 390x844, light theme, network blocked (outside requests answered 204).

| Item | Value |
|---|---|
| Version | 1.2.7 |
| Reached TestFlight | 13 Dec 2026 02:56 Perth (18:56 UTC, 12 Dec), Codemagic iOS build #66 (commit 9d7e83e); "UPLOAD SUCCEEDED with no errors". Codemagic added the build to group HP and created the Beta App Review submission (state WAITING_FOR_REVIEW). |
| Reached Google Play | 13 Dec 2026 03:03 Perth (19:03 UTC, 12 Dec), Codemagic Android build #63 (commit b75e572), **version code 63**; release 1.2.7 on track alpha, status completed. |
| Public release | iOS: Codemagic ios-release build (commit bcf093d) finished green and its submit step reported success; App Store Connect state not read by this step (sign-in needed). Android: android-release FAILED at "Promote Alpha to Production": "The caller does not have permission". Play Production still shows 62 (1.2.6). |
| Hop-Web commit | 55eab9e (index.html, sw.js, passports.js). 8 commits fast-forwarded in first with Jason's approval (2 HOPios: Andorra stay 2449d0f and JOB 112E fb1e2bb; 6 bot commits: entry-recheck, advisories, visa-approve; data/ and tools/ files only, none of the shipped files). |
| hop-ios-app commit | 9d7e83e (MARKETING_VERSION 1.2.7, www from the 1.2.7 build); bcf093d adds release_notes.json only |
| Hop_Android commit | b75e572 (versionName 1.2.7, same www); af2a665 adds release_notes.json only |
| Tags | v1.2.7 on 55eab9e, 9d7e83e and b75e572 (none existed) |
| index.html SHA-256 (web, as committed) | cb66d2124d40dcc9e46a3fa359a2688d74c16fb646290cb0d47a36376edd162d (9,510,731 bytes) |
| www/index.html SHA-256 (inside both apps) | 14cd3b5937bbfb83816ca6e5e11c8c1b28f339760f4f6730a2633741a1eb28a8 (9,510,891 bytes) |
| sw.js SHA-256 | 622c23d3c0a8c0ad0be68e735c3d3fbe9e91e5046533c4c79fd6af1b9d9de37e |
| privacy.html SHA-256 (unchanged) | 8d2d68a6a18d1e81515ffa1682851e6fcbaa1a07272c3018aa49222e67370382 |
| passports.js SHA-256 (changed: 30 spelling rows) | 4458dd6450488c73a56d6d9f1d2f5049c572d64d6d4035bdc9c677973c73b3d5 |
| images.js SHA-256 (unchanged) | cf95b9b0169cd3ee5cdcdee4d1caebe7be557968bb5305599236607a0070a52f |
| Legal track and version built in | Track 2, version 5, unchanged from 1.2.6 (no legal literal changed; the upgrade capture shows no pop-up). hop-data legal/track-2.json hash not re-read in this run. |
| Website | No website page changed in this release. |
| Premium | Prices come from the store (RevenueCat). The Premium screens here use canned test prices and a stubbed store plug-in: **no payment**. |
| What changed | Schengen days on Home and in the pop-up (now and for the trip), Gibraltar, Aland Islands, Monaco and the Holy See count toward the 90 days, tidier trip sheet and Check cards, VoA and "N to do before arrival" wording, stay and advice pills on one line, text sizes on the trip card, solid pop-up backgrounds, 99 spelling and wording fixes. No saved-data key was added or changed. |

## What blocks use until the person answers
- First launch (fresh install): index.html, function _lgFirstRun (notice "Before you start"; the rest waits until Continue). Proof: the first-launch capture, fresh browser context, showed only the notice before any tap.
- Changed Terms or Disclaimer needing agreement: index.html, function _lgGate (pop-up _lgPopTerms; "If you do not agree" is _lgDisagree). No legal change in this release: an upgrade from 1.2.6 showed no pop-up (upgrade-no-popup capture).
- The I agree and Do not agree captures are the built-in layout opened by calling it directly, not a real notice.

## Screens in this folder
1.2.7_do-not-agree_2026-12-13.png, 1.2.7_first-launch_2026-12-13.png, 1.2.7_i-agree_2026-12-13.png, 1.2.7_subscription-android-demo-no-payment-small-print_2026-12-13.png, 1.2.7_subscription-android-demo-no-payment_2026-12-13.png, 1.2.7_subscription-ios-demo-no-payment-small-print_2026-12-13.png, 1.2.7_subscription-ios-demo-no-payment_2026-12-13.png, 1.2.7_upgrade-no-popup_2026-12-13.png
