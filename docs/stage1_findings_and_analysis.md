# Stage 1 v1.1 findings by evidence grade

Stage 1 uses 500 m cells in UTM Zone 44N and cleaned VIIRS detections in Almora. A fire-day is one unique cell and calendar date with a detection. The historical period is 2019–2023 and the held-out period is 2024–2026, with a common FIRMS cutoff of October 31, 2026. Peak season is March 16–June 15 inclusive. Every seasonal percentage compares the same calendar window across the two periods. [Verified summary](../outputs/stage1/stage1_verified_summary.json)

## A. Substantiated data hygiene and scope limits

| Check | Verified result | Unit or denominator |
| --- | --- | --- |
| Grid and nominal area | 13,013 total cells, 12,588 core cells, 3,147.0 km² of nominal core area | Core requires at least half the cell inside Almora. Nominal area is 12,588 × 0.25 km² before clipping. The GAUL boundary area is 3,148.5 km². |
| Core completeness | 0.00% NA and zero infinite values | All 12,588 core cells across 51 numeric and boolean fields |
| Sentinel-2 coverage | 16 scenes in 2018 and 36 in each year from 2019 through 2026 | Pre-fire scenes per year over Almora, DOY 15–74 inclusive |
| Land-cover agreement | Pearson r = +0.878 | Dynamic World 2019–2023 tree probability vs ESA WorldCover 2021 tree fraction, all 12,588 core cells |
| Same-day repeat detection aggregation | 14,507 → 11,171 (23.00%) in 2019–2023; 9,142 → 7,035 (23.05%) in 2024–2026 | Reduction relative to full-year cleaned core detections in each period, pooled across both satellites |
| Core spring share | 8,479 / 11,171 (75.90%) and 5,292 / 7,035 (75.22%) | Peak fire-days divided by full-year core fire-days for each period |
| Clipped OSM network | 3,675.592 km of drivable roads and 173.381 km of forest tracks (3,848.973 km combined unique) | Undirected line lengths strictly inside Almora in EPSG:32644 |
| Boundary sliver | `ALM_00624`, stored `inside_frac = 0.0000`, with 1.363 m² of district overlap | One non-core cell retained in both products and excluded from core analyses. Its overlap is below 900 m², the area of one 30 m analysis pixel. |

Grouping detections by cell and day collapses repeats from either satellite, including cross-satellite coincidences. The 23% reduction measures all such repeats together. The verifier found zero core or non-sliver cells with missing predictors. The sole documented sliver already had 12 blank predictors in its source tile. [Verified summary](../outputs/stage1/stage1_verified_summary.json)

| Year | NOAA-20 detections | Suomi NPP detections | Total available cleaned detections |
| --- | ---: | ---: | ---: |
| 2019 | 1,905 | 1,951 | 3,856 |
| 2020 | 550 | 597 | 1,147 |
| 2021 | 2,129 | 2,101 | 4,230 |
| 2022 | 1,875 | 1,943 | 3,818 |
| 2023 | 777 | 748 | 1,525 |
| 2024 | 2,667 | 2,561 | 5,228 |
| 2025 | 665 | 638 | 1,303 |
| 2026 | 1,432 | 1,231 | 2,663 |

The satellite table covers cleaned detections across Almora, including non-core cells and available dates beyond the study cutoff. NOAA-20 and Suomi NPP counts were broadly balanced in 2019–2025. In 2026, Suomi NPP recorded 14.0% fewer detections than NOAA-20, using 1,432 as the denominator. The recorded Suomi NPP archive end was November 2, 2026, after peak season. These counts leave the cause of the difference unresolved. [Stage 1 v1.1 audit](../outputs/stage1/stage1_audit_report.txt) · Stage 1 pipeline (project workspace)

**Scope.** The dataset has no weather, climate or drought covariates. The 5,228 cleaned detections in 2024 and 1,303 in 2025 establish substantial interannual variation. Weather is a plausible contributor whose effect cannot be estimated from this dataset. The analysis targets **spatial wildfire susceptibility**. Interannual severity attribution and daily fire forecasting require additional observations and validation.

## B. Partially substantiated forest mask terminology and enrichment

The `dw_tree_prob >= 0.50` rule selects 42.72% of core cells with a mean WorldCover tree fraction of 92.58%. The core maximum of the processed Dynamic World tree probability is 0.7276. Averaging softmax class probabilities across dates and across each cell smooths the feature. The measured maximum is specific to this dataset. The rule excludes all 4,219 cells in the `[0.35, 0.50)` probability bin, which average 69.76% WorldCover tree cover and 7.20% Dynamic World crop probability. This group includes land consistent with open woodland. Field labels for canopy type are unavailable. [Verified summary](../outputs/stage1/stage1_verified_summary.json)

| Paper term | Locked data field and rule | Cells / all core cells | Peak fire-days / all core peak fire-days, 2019–2023 | Peak fire-days / all core peak fire-days, 2024–2026 | Peak enrichment vs core average, historical / held-out |
| --- | --- | ---: | ---: | ---: | ---: |
| Tree-Dominated Land | `is_forest_primary`, WorldCover tree ≥0.50 and Dynamic World crop <0.15 on core cells | 10,015 / 12,588 (79.56%) | 7,807 / 8,479 (92.07%) | 4,841 / 5,292 (91.48%) | 1.157× / 1.150× |
| Dense-Canopy Forest | `is_forest_dense`, Dynamic World tree ≥0.50 on core cells | 5,378 / 12,588 (42.72%) | 5,413 / 8,479 (63.84%) | 3,217 / 5,292 (60.79%) | 1.494× / 1.423× |

Enrichment divides the fire-day share by the cell share. The Tree-Dominated crop rule excluded 29 of 10,044 WorldCover-eligible core cells. The corresponding mid-elevation Tree-Dominated mask contains 7,225 of 12,588 core cells (57.40%) and accounts for 5,661 of 8,479 historical peak fire-days (66.76%) and 3,493 of 5,292 held-out peak fire-days (66.01%). These are map-based land-cover terms. The supplied Forest Survey of India comparator of approximately 55–57% provides context and lacks independent verification or a harmonized denominator in this local audit. WorldCover can include agroforestry and woodlots in the tree class, which may contribute to the higher mapped share. ESA WorldCover v200 also represents a fixed 2021 epoch. [Verified summary](../outputs/stage1/stage1_verified_summary.json)

## C. Substantiated accessibility gap with unsubstantiated causal mechanisms

The 1,000–1,800 m band is an elevation proxy for the pine belt. Accessible cells are within 500 m of a drivable road and have mean slope ≤30°. Relative density is a group's share of core fire-days divided by its share of all core cells. Each seasonal denominator is reported in the verified summary. The inaccessible-to-accessible ratio uses unrounded group densities.

| Pine mask | Period | Season | Accessible / core density | Inaccessible / core density | Inaccessible / accessible density |
| --- | --- | --- | --- | --- | --- |
| Tree-Dominated | 2019–2023 | Full | 0.973× | 1.377× | 1.414× |
| Tree-Dominated | 2019–2023 | Peak | 0.981× | 1.385× | 1.411× |
| Tree-Dominated | 2024–2026 | Full | 0.935× | 1.372× | 1.468× |
| Tree-Dominated | 2024–2026 | Peak | 0.948× | 1.396× | 1.473× |
| Dense-Canopy | 2019–2023 | Full | 1.234× | 1.650× | 1.337× |
| Dense-Canopy | 2019–2023 | Peak | 1.290× | 1.720× | 1.333× |
| Dense-Canopy | 2024–2026 | Full | 1.171× | 1.613× | 1.377× |
| Dense-Canopy | 2024–2026 | Peak | 1.191× | 1.679× | 1.409× |

Inaccessible cells have 1.33×–1.47× the fire-day density of accessible cells across all eight comparisons. Dense-Canopy Inaccessible Pine contains 1,986 of 12,588 core cells (15.78%, or 496.5 km² of nominal cell area). It contributes 2,301 of 8,479 (27.14%) historical peak fire-days and 1,402 of 5,292 (26.49%) held-out peak fire-days. Fire-day density describes detected recurrence per grid area. [Verified summary](../outputs/stage1/stage1_verified_summary.json)

Five unresolved questions for Stage 2.

1. **Composite mask.** The rule bundles road distance and slope. Estimate their associations separately and assess their interaction.
2. **Multivariate confounding.** Roads may follow valleys and villages, where `dw_built_prob` can be higher and canopy sparser. Test whether `road_dist_m` retains a positive association after accounting for `slope_deg`, canopy cover, `dw_built_prob` and `elev_m`.
3. **Untested mechanisms.** Villager sweeping and collection of *pirul* near roads could reduce litter buildup there. Slower suppression in remote areas could prolong fires. Both explanations require independent field or response evidence.
4. **Ignitions and persistence.** Fire-days can arise from new ignitions or repeat detections of a fire that persists over several days. The cell-day metric cannot identify either process separately.
5. **Threshold dependence.** Evaluate road cutoffs of 250, 500 and 1,000 m crossed with slope cutoffs of 20°, 25° and 30°. Report group counts and uncertainty for all nine settings.

## D. Moderately substantiated seasonal shift pending artifact checks

The table reports dimensionless Spearman rho across the stated forest-mask cell count in each period. Off-season is every date outside the peak window, including the post-monsoon and winter/early-spring windows. [Verified summary](../outputs/stage1/stage1_verified_summary.json)

| Forest mask | Cells (n) | Predictor | Off 2019–2023 | Peak 2019–2023 | Off 2024–2026 | Peak 2024–2026 |
| --- | --- | --- | --- | --- | --- | --- |
| Tree-Dominated | 10,015 | `south_pct` | +0.1573 | +0.0656 | +0.1318 | +0.0465 |
| Tree-Dominated | 10,015 | `elev_m` | +0.0046 | +0.0825 | +0.0711 | +0.0555 |
| Tree-Dominated | 10,015 | `slope_deg` | +0.0837 | +0.1672 | +0.0073 | +0.1558 |
| Tree-Dominated | 10,015 | `road_dist_m` | +0.0800 | +0.1809 | +0.0658 | +0.1357 |
| Tree-Dominated | 10,015 | `drive_or_track_dist_m` | +0.0855 | +0.1891 | +0.0643 | +0.1401 |
| Tree-Dominated | 10,015 | `p19_23_ndmi` | +0.0170 | +0.2887 | +0.0318 | +0.2207 |
| Tree-Dominated | 10,015 | `p19_23_ndvi` | +0.0195 | +0.2638 | +0.0226 | +0.2098 |
| Tree-Dominated | 10,015 | `dw_tree_prob` | +0.0331 | +0.2783 | +0.0516 | +0.1997 |
| Tree-Dominated | 10,015 | `wc_tree_pct` | +0.0605 | +0.2728 | +0.0391 | +0.2075 |
| Dense-Canopy | 5,378 | `south_pct` | +0.1849 | +0.1066 | +0.1756 | +0.0486 |
| Dense-Canopy | 5,378 | `elev_m` | -0.0141 | +0.0369 | +0.0649 | +0.0221 |
| Dense-Canopy | 5,378 | `slope_deg` | +0.0530 | +0.1538 | -0.0074 | +0.1326 |
| Dense-Canopy | 5,378 | `road_dist_m` | +0.0613 | +0.1600 | +0.0352 | +0.1110 |
| Dense-Canopy | 5,378 | `drive_or_track_dist_m` | +0.0644 | +0.1706 | +0.0352 | +0.1208 |
| Dense-Canopy | 5,378 | `p19_23_ndmi` | -0.0338 | +0.1520 | -0.0147 | +0.1371 |
| Dense-Canopy | 5,378 | `p19_23_ndvi` | -0.0688 | +0.0789 | -0.0553 | +0.1032 |
| Dense-Canopy | 5,378 | `dw_tree_prob` | -0.0591 | +0.0972 | -0.0216 | +0.0877 |
| Dense-Canopy | 5,378 | `wc_tree_pct` | +0.0357 | +0.1454 | +0.0165 | +0.1217 |

The off-season `south_pct` association is stronger in all four pairings. The off-season-to-peak multiples are 2.40× and 2.83× on Tree-Dominated Land and 1.73× and 3.61× on Dense-Canopy Forest, in historical and held-out order. Greater solar input on south-facing slopes in cooler months is a plausible explanation. The full off-season contrast cannot isolate a winter radiation mechanism.

Three checks for Stage 2.

1. **Zero inflation and tied ranks.** Sparse off-season fire-days produce many tied zeros, which can constrain or change attainable Spearman rho for NDMI and slope. Compare any-fire AUROC, which is insensitive to class prevalence when class-conditional score distributions are held fixed, alongside risk ratios with explicit group denominators and spatially blocked uncertainty.
2. **Season mixture and predictor overlap.** Split October–December, January 1–March 15, and March 16–June 15, and account for June 16–September in the seasonal totals. Historical off-season fires during the pre-fire DOY 15–74 window can overlap `p19_23_ndmi` acquisition dates. Held-out off-season correlations with the historical NDMI composite are also weak (+0.0318 on Tree-Dominated Land and −0.0147 on Dense-Canopy Forest), with no temporal overlap. This weakens an overlap-only explanation.
3. **Magnitude.** Off-season `south_pct` rho is roughly +0.13–+0.18. Squaring the observed correlations gives approximately 1.7%–3.4% shared rank variance in a simple bivariate rank regression. A multivariate model could yield different effects.

## E. Weak evidence for winter NDMI as a distinct fuel proxy

On Tree-Dominated Land, historical peak fire-day rho clusters for `p19_23_ndmi` (+0.2887), `dw_tree_prob` (+0.2783), `wc_tree_pct` (+0.2728) and `p19_23_ndvi` (+0.2638). Within Dense-Canopy Forest, historical NDMI (+0.1520) exceeds WorldCover tree fraction (+0.1454) by 0.0066, about 0.01. Similar outcome associations motivate a collinearity check and leave the inter-predictor dependence and independent signal unmeasured. The pre-fire timing also limits interpretation as contemporaneous summer drought. Stage 2 should test partial associations and use spatially blocked ablations over a canopy-cover baseline before attributing incremental value to NDMI or describing it as a distinct evergreen chir-pine fuel proxy. [Verified summary](../outputs/stage1/stage1_verified_summary.json)

## F. Insufficient evidence for a standalone road-or-track distance claim

The peak-season Spearman increase from using `drive_or_track_dist_m` instead of `road_dist_m` is +0.0044 to +0.0106 across the four mask-period comparisons at displayed precision. These small differences lack spatially blocked uncertainty estimates. Their separation from sampling variation under spatial autocorrelation remains unverified. OSM captures only 173.4 km of forest tracks inside Almora and may miss rural footpaths and jeep tracks. Retain road-or-track distance as a minor sensitivity check. [Verified summary](../outputs/stage1/stage1_verified_summary.json)

## Locked Stage 2–3 structural pre-flight checks

1. **Stage 2 predictive ceiling and baselines.** Compare RF, XGBoost and LightGBM against historical `peak_fire_days_19_23` alone and logistic regression on the same defined binary outcome. Apply spatial block CV and a frozen, unseen 2024–2026 evaluation. For historical validation, construct the recurrence baseline from observations available before the target interval. The 500 m grid aggregates 375 m VIIRS detections, so nearby cells can share events and environmental conditions. Fit and select models within training folds before evaluating the held-out period.
2. **Stage 3 species proxy.** The 1,000–1,800 m forested band can include broadleaf oak and mixed stands. Refine a chir-pine proxy with suitable evidence or use pine-fraction sensitivity bounds of 40%, 60% and 80%. Treat collectable *pirul* as a separate quantity with collection constraints.
3. **Stage 3 MILP economics, routing and causal framing.** Cache a routable OSMnx `MultiDiGraph` as GraphML and use network shortest-path distances. The saved edge layer supports geometric access measures and lacks routable topology. Ground litter yield (tonnes/ha/year), wages (₹/kg), haulage (₹/tonne-km) and hub throughput (with an explicit time unit) in cited Uttarakhand, UREDA or FRI literature and run sensitivity ranges. Frame the objective as risk-weighted mitigation potential or targeted risk exposure. The evidence supports comparing collection and haul costs against the spatial distribution of fire risk. A causal estimate of fire elimination requires separate intervention evidence.

The [Stage 1 audit and decisions](stage1_audit_and_decisions.md) records the local all-PASS sign-off and the original scientific definitions.
