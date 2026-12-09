# Stage 1 audit and decisions

## 1. Initial Stage 1 baseline checks

The FAO GAUL 2025 Level 2 Almora polygon measured 3,148.5 km² in the cached boundary metadata. The 500 m UTM 44N grid contained 13,013 cells touching the district and 12,588 core cells with at least half their area inside it. All 13 features checked in the initial audit were 0.00% missing on core cells. Dynamic World tree probability and ESA WorldCover 2021 tree fraction had a core-cell Pearson correlation of 0.878.

The pre-fire Sentinel-2 diagnostic counted 16 scenes in 2018 and 36 every year from 2019 through 2026. The FIRMS extract contained both VIIRS satellites in 2018 (1,095 NOAA-20 and 1,597 Suomi NPP detections). The 2019 start provides uniform Sentinel-2 scene counts and preserves the full-year dual-satellite study design. The per-satellite detection counts establish presence in 2018. Day-by-day coverage cannot be determined from those counts. The historical and evaluation periods are 2019–2023 and 2024–2026, with the FIRMS cutoff on 2026-10-31.

Core cells had 14,507 detections and 11,171 unique cell-days in 2019–2023, followed by 9,142 detections and 7,035 cell-days in 2024–2026. Aggregating by unique cell and day reduced the counts by 23.00% and 23.05%, respectively. This removes repeat detections on the same day from either or both satellites. The initial audit cannot attribute the full reduction to cross-satellite repeats alone.

See the [preserved initial audit](../outputs/stage1/stage1_audit_report_v1_initial.txt) and [boundary metadata](../outputs/stage1/cache/almora_boundary_meta.json).

## 2. Questions raised after Stage 1

- Core cells outside the initial forest mask accounted for 39.60% and 42.29% of fire-days. The mask required Dynamic World tree probability of at least 0.50 and crop probability below 0.25. We checked how much tree cover and cropping the excluded cells had.
- We measured overlap between observed fire dates and the Sentinel-2 DOY 15–74 window and compared it with the spring fire season.
- The initial OSM summary reported 9,931.1 km of drivable roads and 226.7 km of tracks. The drivable network was directed, and both networks covered a buffer around Almora. We checked the physical line length inside the district for Table 1.

## 3. Stage 1B evidence

- The core-cell maximum of `dw_tree_prob` was 0.7276. The feature averages Dynamic World softmax probabilities across dates and then across each cell, which smooths the probability signal. The observed maximum applies to the processed Almora feature.
- The `[0.35, 0.50)` bin held 4,219 core cells averaging 69.76% WorldCover tree cover and 7.20% Dynamic World crop probability. It accounted for 3,212 historical fire-days (28.75% of the core total) and 2,050 evaluation fire-days (29.14%). The original `dw_crop_prob < 0.25` rule excluded zero of the 5,378 core cells with `dw_tree_prob >= 0.50`.
- Of 23,770 available cleaned FIRMS detections in 2019–2026, 18,313 (77.04%) fell on Mar 16–Jun 15 and 2,877 (12.10%) fell within literal DOY 15–74. Calendar Jan 15–Mar 15 includes five more detections on leap-year Mar 15. Four November 2026 N20 detections were after the Stage 1 cutoff and were included in this diagnostic only.
- Dissolving coincident directions and clipping to Almora gave 3,675.592 km of drivable roads and 173.381 km of tracks. The combined unique length was 3,848.973 km.
- On the 5,378 initial dense-forest core cells, the historical full-year fire-day rate had Spearman rho +0.1723 with `road_dist_m` and +0.1226 with pre-fire `p19_23_ndmi`. Evaluation values were +0.1142 and +0.1173. These are univariate associations.

The Stage 1B diagnostic (project workspace) reconstructed the saved full-year detection and distinct fire-day counts in each cell and period.

## 4. Locked Stage 1 v1.1 corrections

- Primary Forest uses core cells with `wc_tree_pct >= 0.50` and `dw_crop_prob < 0.15`. Dense Forest uses core cells with `dw_tree_prob >= 0.50`. Each pine-belt mask also requires elevation from 1,000 to 1,800 m inclusive. Road-accessible pine requires `road_dist_m <= 500` and `slope_deg <= 30`. The remaining pine-belt cells are classified as inaccessible.
- The full-year fire columns are retained. Peak-season targets count Mar 16–Jun 15 inclusive by calendar date, with the same FIRMS filters, study cutoff and period lengths. Off-season fire-days are full-year minus peak-season distinct cell-days. Sentinel-2 DOY 15–74 and the pre-2024 Dynamic World predictor window are retained.
- Table 1 uses unique undirected road and track geometry clipped to the strict Almora interior in UTM 44N. Accessibility distances use the original buffered network.
- The offline rebuild uses cached boundary, Sentinel-2 scene counts, GEE tiles, OSM edges and extracted FIRMS files. The verification map ranks the top 25 Primary pine-belt cells by historical peak-season fire-days.

## 5. Stage 1 v1.1 results and comparison

The cache-only rebuild completed with the original 53 GEE tiles. All 35 original master CSV columns matched their pre-run values exactly, including every full-year fire variable and both buffered distance columns. The CSV and GeoPackage agree on all 18 added columns, including six boolean masks. The verification map contains the 25 Primary pine cells with the highest historical peak-season fire-day counts.

The initial forest mask and the v1.1 Dense Forest mask both select 5,378 cells (42.72% of core cells). Primary Forest selects 10,015 (79.56%), and the new crop rule excludes 29 of 10,044 WorldCover-eligible core cells. Each fire-day percentage below uses all core fire-days for that period and season as its denominator.

| Forest mask | Core cells | Full 2019–2023 | Full 2024–2026 | Peak 2019–2023 | Peak 2024–2026 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Initial forest mask | 5,378 | 6,747 (60.40%) | 4,060 (57.71%) | — | — |
| v1.1 Primary Forest | 10,015 | 10,111 (90.51%) | 6,204 (88.19%) | 7,807 (92.07%) | 4,841 (91.48%) |
| v1.1 Dense Forest | 5,378 | 6,747 (60.40%) | 4,060 (57.71%) | 5,413 (63.84%) | 3,217 (60.79%) |

Outside Primary Forest, the remaining shares are 9.49% and 11.81% for full-year fire-days and 7.93% and 8.52% for peak-season fire-days. The initial mask's full-year excluded shares were 39.60% and 42.29%.

| Core outcome | 2019–2023 | 2024–2026 |
| --- | ---: | ---: |
| Full-year detections | 14,507 | 9,142 |
| Peak-season detections | 11,224 | 6,988 |
| Full-year fire-days | 11,171 (2,234.2/yr) | 7,035 (2,345.0/yr) |
| Peak-season fire-days | 8,479 (1,695.8/yr) | 5,292 (1,764.0/yr) |
| Peak share of full-year fire-days | 75.90% | 75.22% |
| Off-season fire-days | 2,692 | 1,743 |

Primary Pine contains 7,225 cells, of which 3,967 are accessible by the specified road and slope thresholds. Dense Pine contains 3,713 cells, of which 1,727 are accessible. Pine fire-day density ratios divide each group's share of all core fire-days by its share of core cells.

| Mask | Full 2019–2023 | Full 2024–2026 | Peak 2019–2023 | Peak 2024–2026 |
| --- | ---: | ---: | ---: | ---: |
| Primary Pine Accessible | 0.973 | 0.935 | 0.981 | 0.948 |
| Primary Pine Inaccessible | 1.377 | 1.372 | 1.385 | 1.396 |
| Dense Pine Accessible | 1.234 | 1.171 | 1.290 | 1.191 |
| Dense Pine Inaccessible | 1.650 | 1.613 | 1.720 | 1.679 |

The OSM accounting changed from 9,931.1 km of directed buffered roads and 226.7 km of buffered tracks to 3,675.592 km of undirected drivable roads and 173.381 km of tracks strictly inside Almora. The combined unique length is 3,848.973 km.

For the historical and evaluation periods respectively, peak-season Spearman rho for road distance is +0.1809 and +0.1357 on Primary Forest and +0.1600 and +0.1110 on Dense Forest. Pre-fire NDMI rho is +0.2887 and +0.2207 on Primary Forest and +0.1520 and +0.1371 on Dense Forest. The initial Dense Forest full-year values were +0.1723 and +0.1142 for road distance and +0.1226 and +0.1173 for NDMI.

See the [complete v1.1 audit](../outputs/stage1/stage1_audit_report.txt) for the full mask, density and correlation tables.

## 6. Stage 1 v1.1 Analysis & Key Empirical Findings

The [Stage 1 findings and analysis](stage1_findings_and_analysis.md) records the evidence grades, unresolved mechanisms and structural risks for Stages 2–3. Use **Tree-Dominated Land** for `is_forest_primary` and **Dense-Canopy Forest** for `is_forest_dense` in paper-facing results. This audit retains the original mask names where they identify historical definitions and output labels. The [verified JSON summary](../outputs/stage1/stage1_verified_summary.json) supplies explicit denominators and units for the mask counts, period-specific fire-days, density ratios, network lengths and full seasonal Spearman matrix.

Primary Forest (`wc_tree_pct >= 0.50` and `dw_crop_prob < 0.15` on core cells) covers 79.56% of core cells and captures 92.07% of historical peak fire-days and 91.48% of evaluation peak fire-days. Dense Forest (`dw_tree_prob >= 0.50` on core cells) covers 42.72% of core cells and captures 63.84% and 60.79%, respectively.

Inaccessible pine had 1.33×–1.47× the fire-day density of accessible pine across all eight combinations of forest definition, period and season. Each multiplier below uses unrounded fire-days per cell for the two groups. Dense Inaccessible Pine represents 15.78% of Almora core cells and accounts for 27.14% of historical and 26.49% of evaluation peak fire-days.

| Forest definition | Full 2019–2023 | Full 2024–2026 | Peak 2019–2023 | Peak 2024–2026 |
| --- | ---: | ---: | ---: | ---: |
| Primary Pine | 1.41× | 1.47× | 1.41× | 1.47× |
| Dense Pine | 1.34× | 1.38× | 1.33× | 1.41× |

All seven Primary Forest features below retained positive univariate Spearman associations with peak fire-days in the held-out 2024–2026 period. The associations weakened in the evaluation period. The historical pre-fire spectral and cover features remained among the strongest of those tested. These are descriptive associations, with model validation and attribution reserved for Stage 2.

| Primary Forest feature | Peak rho 2019–2023 | Peak rho 2024–2026 |
| --- | ---: | ---: |
| `p19_23_ndmi` | +0.2887 | +0.2207 |
| `wc_tree_pct` | +0.2728 | +0.2075 |
| `p19_23_ndvi` | +0.2638 | +0.2098 |
| `dw_tree_prob` | +0.2783 | +0.1997 |
| `drive_or_track_dist_m` | +0.1891 | +0.1401 |
| `road_dist_m` | +0.1809 | +0.1357 |
| `slope_deg` | +0.1672 | +0.1558 |

`south_pct` had a stronger positive association with off-season fire-days across both masks and periods. Off-season includes every date outside Mar 16–Jun 15. A winter-only comparison would require a separate winter date mask. The full local diagnostic also compares elevation, slope, road distance and historical NDMI.

| Forest definition | Off-season rho 2019–2023 | Peak rho 2019–2023 | Off-season rho 2024–2026 | Peak rho 2024–2026 |
| --- | ---: | ---: | ---: | ---: |
| Primary Forest | +0.1573 | +0.0656 | +0.1318 | +0.0465 |
| Dense Forest | +0.1849 | +0.1066 | +0.1756 | +0.0486 |

## 7. Known Stage 1 Limitations & Caveats

- The 1,000–1,800 m forested belt is an elevation proxy for Chir Pine. It cannot distinguish Chir Pine from broadleaf oak at the species level.
- The 173.4 km of OSM forest tracks inside Almora likely underrepresent actual rural Himalayan footpaths and jeep tracks. The saved road layer has 3,445 edge features but lacks `u`, `v` and `key`, and there is no cached GraphML. Stage 3 can fetch and cache the full directed multigraph for shortest-path transport routing and check network connectivity then.
- ESA WorldCover v200 represents one 2021 snapshot. Its tree-cover fraction was cross-checked against the 2019–2023 Dynamic World baseline (core-cell Pearson r = 0.878).
- The 500 m grid aggregates 375 m VIIRS fire detections. Stage 2 must handle spatial autocorrelation across nearby cells with spatial block cross-validation.
- The 2026 Suomi NPP count (1,231) is 14.0% below NOAA-20 (1,432) in the available cleaned records. The Stage 1 source records the Suomi NPP archive end as Nov 2, 2026, after peak season. The satellite totals alone do not establish the reason for the difference.

## 8. Stage 1 Verification Sign-Off

**PASS — Stage 1 v1.1 verification closed on 2026-11-30.** The local verifier (project workspace) exited with status 0. Core completeness and bounds use zero tolerance. Missing GEE predictors are permitted only on non-core cells with `inside_frac < 0.01`. Every present predictor must be finite and within its bounds. No Earth Engine or Overpass calls were made.

| Check | Result | Evidence |
| --- | --- | --- |
| Row identity and attributes | PASS | Both files contain 13,013 unique cell IDs with zero duplicates. All 53 shared fields agree by ID within the verifier's numeric tolerance. |
| Geometry | PASS | EPSG:32644, with 13,013 valid polygons of exactly 250,000 m² each. |
| Core completeness and bounds | PASS | All 12,588 core cells have finite values for all 51 numeric and boolean fields, and satisfy all 12 predictor bounds. |
| All-row structural and mathematical invariants | PASS | Coverage, fire accounting, distance ordering and mask nesting passed in both files. |
| All-row predictor bounds and non-core sliver rule | PASS | Every present predictor passes. Zero core or non-sliver cells have missing predictors. The sole qualifying cell, non-core `ALM_00624`, has `inside_frac = 0.0000` and overlaps Almora by 1.363 m², below the 900 m² area of one 30 m analysis pixel. Its 12 missing predictors are already blank in cached tile `T_37_326.csv`. |
| Seasonal and routing diagnostics | Completed | Seasonal rho values are above. The OSM edge layer is readable, and cached network topology is unavailable. |
| Structured re-export | PASS | The verifier recomputed the JSON from the master CSV and local caches. Its `--print-summary-tables` mode reads the saved JSON and emits Markdown pipe tables. |

The initial strict check treated any missing predictor in any row as a failure. It identified the same boundary sliver in both products. The final local rerun used the approved non-core sliver rule and preserved both published datasets. Stage 2 design and Stage 3 routing were outside this verification run.
