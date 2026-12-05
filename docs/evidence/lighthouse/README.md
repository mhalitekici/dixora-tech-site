# Lighthouse reports

[5 Aralık 2026 tasarım revizyonu ölçümleri](revision/README.md)

Lighthouse 13.0.1 ran in local Chrome against a production build on loopback. Indexing was enabled in that build to exercise production SEO behavior. The regular preview configuration retains noindex. The checked-in benchmark toolchain was subsequently upgraded to Lighthouse 13.7.0 during dependency remediation. These reports preserve the measured 13.0.1 runs.

| Report | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| [Mobile homepage](mobile-home.html) | 89 | 100 | 100 | 100 | 3.53 s | 0.0020 | 138 ms |
| [Mobile POS](mobile-pos.html) | 94 | 100 | 100 | 100 | 2.98 s | 0.0170 | 111 ms |
| [Mobile WiFi](mobile-wifi.html) | 98 | 100 | 100 | 100 | 2.29 s | 0.0001 | 38 ms |
| [Desktop homepage](desktop-home.html) | 100 | 100 | 100 | 100 | 0.69 s | 0.0004 | 42 ms |
| [Desktop POS](desktop-pos.html) | 100 | 100 | 100 | 100 | 0.71 s | 0.0152 | 25 ms |
| [Desktop WiFi](desktop-wifi.html) | 100 | 100 | 100 | 100 | 0.65 s | 0.0000 | 0 ms |

The mobile homepage and mobile POS remain below the 95 performance goal and above the 2.5-second LCP goal. Layout shift stayed below 0.1 in all six runs. INP requires interaction data. TBT is the lab measure recorded here.

Refinements prioritized pre-sized WebP variants for the first image, deferred Motion until a POS walkthrough step changed, skipped below-the-fold layout work on mobile, and subset the fonts for the published Turkish locale. Chrome transferred about 158 KiB of scripts per audited page in the final run. The mobile homepage improved from 79 to 89, with LCP falling from 4.17 to 3.53 seconds and TBT from 299 to 138 ms. The desktop preview contrast finding cleared after the UI frame received an explicit background.

The [final machine-readable summary](summary.json), [baseline](summary-baseline.json) and [second-pass summary](summary-second-pass.json) retain the sample measurements.
