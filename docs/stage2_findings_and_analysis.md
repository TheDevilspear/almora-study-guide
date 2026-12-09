# Stage 2 findings and analysis

**Status: CLOSED / LOCKED as of 2026-11-30.** This document reads the archived Stage 2A and Stage 2B results for the March 16–June 15 peak target and the agreed 2019–2023 historical and 2024–2026 held-out split. No Stage 2B models were refit, retuned or rescored for this closeout. Stage 2A regressions fitted separately to 2024–2026 outcomes are descriptive diagnostics. Stage 2B used those outcomes only after fitting, sensitivity checks and final risk scoring. [Stage 2A verified summary](../outputs/stage2/stage2a_checks_summary.json) · [Stage 2B locked summary](../outputs/stage2/stage2b_model_summary.json)

## Substantiated descriptive evidence — Stage 2A

### Predictor collinearity

On 10,015 Tree-Dominated Land cells, the largest VIFs were 12.971510 for NDVI, 10.225748 for NDMI and 9.367743 for Dynamic World tree probability. The road-distance correlation with built-up probability was Spearman ρ = −0.5284. VIF is dimensionless and uses auxiliary OLS with an intercept, VIF = 1 / (1 − R²). All VIF regressions excluded `drive_or_track_dist_m`. [Stage 2A verified summary](../outputs/stage2/stage2a_checks_summary.json)

| Predictor A | Predictor B | Cells | Spearman ρ |
| --- | --- | --- | --- |
| `p19_23_ndmi` | `p19_23_ndvi` | 10,015 | +0.9479 |
| `p19_23_ndmi` | `dw_tree_prob` | 10,015 | +0.8994 |
| `p19_23_ndmi` | `wc_tree_pct` | 10,015 | +0.8441 |
| `p19_23_ndvi` | `dw_tree_prob` | 10,015 | +0.9112 |
| `p19_23_ndvi` | `wc_tree_pct` | 10,015 | +0.8763 |
| `dw_tree_prob` | `wc_tree_pct` | 10,015 | +0.8243 |
| `road_dist_m` | `slope_deg` | 10,015 | +0.2411 |
| `road_dist_m` | `elev_m` | 10,015 | +0.1919 |
| `road_dist_m` | `wc_tree_pct` | 10,015 | +0.2730 |
| `road_dist_m` | `dw_built_prob` | 10,015 | -0.5284 |

| Predictor | Cells | Auxiliary R² | VIF |
| --- | --- | --- | --- |
| `elev_m` | 10,015 | 0.261758 | 1.354569 |
| `slope_deg` | 10,015 | 0.313761 | 1.457219 |
| `south_pct` | 10,015 | 0.198344 | 1.247418 |
| `road_dist_m` | 10,015 | 0.258856 | 1.349265 |
| `wc_tree_pct` | 10,015 | 0.758660 | 4.143529 |
| `dw_tree_prob` | 10,015 | 0.893251 | 9.367743 |
| `dw_built_prob` | 10,015 | 0.454915 | 1.834576 |
| `p19_23_ndvi` | 10,015 | 0.922908 | 12.971510 |
| `p19_23_ndmi` | 10,015 | 0.902208 | 10.225748 |

### Road × slope and recurrence

The four buckets partition 7,225 Tree-Dominated Pine cells. In 2024–2026, density relative to all core cells rose from 0.948× in near/gentle cells to 1.235× in far/gentle, 1.552× in near/steep and 1.921× in far/steep cells. This decomposition shows elevation-band fire-day density varies along both the road and slope dimensions. Mean WorldCover tree cover also varies across these groups. Rates use each bucket's cell count and five historical or three held-out years, as applicable. Density divides that rate by the same-period rate across 12,588 core cells. [Stage 2A verified summary](../outputs/stage2/stage2a_checks_summary.json)

| Road (m) | Slope (°) | Cells / core cells (%) | Mean WorldCover tree (%) | 2019–2023 fire-days/cell/year | 2019–2023 density/core | 2024–2026 fire-days/cell/year | 2024–2026 density/core |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ≤500 | ≤30 | 3,967 / 12,588 (31.51%) | 77.81% | 0.1322 | 0.981× | 0.1328 | 0.948× |
| >500 | ≤30 | 2,330 / 12,588 (18.51%) | 82.09% | 0.1793 | 1.331× | 0.1731 | 1.235× |
| ≤500 | >30 | 305 / 12,588 (2.42%) | 85.23% | 0.1587 | 1.178× | 0.2175 | 1.552× |
| >500 | >30 | 623 / 12,588 (4.95%) | 90.96% | 0.2273 | 1.687× | 0.2691 | 1.921× |

| Peak 2024–2026 outcome | Outcome unit | Tree-Dominated Land cells | Spearman ρ with road distance |
| --- | --- | --- | --- |
| Burn years per cell | years (0–3) | 10,015 | +0.1313 |
| Detections per fire-day, burned cells | detections/fire-day | 3,764 | +0.0899 |

Detections per fire-day measure same-day detection multiplicity on cells with at least one peak fire-day. This quantity cannot identify multi-day fire persistence.

### Three-season rank discrimination in 2024–2026

`south_pct` led the tested univariate scores in Post-Monsoon (0.6792 TD, 0.7089 DC) and Winter/Early-Spring (0.6039 TD, 0.6277 DC). In Peak Pre-Monsoon, NDMI led both masks (0.6264 TD, 0.5766 DC). On Tree-Dominated Land, WorldCover and NDVI also reached 0.6177 and 0.6198. Slope reached 0.5866 on Tree-Dominated Land and 0.5686 on Dense-Canopy Forest. The rank shift remains visible using ROC-AUC with substantially different burned-cell base rates. ROC-AUC is dimensionless and is insensitive to prevalence changes that leave class-conditional score distributions fixed. These results do not isolate a seasonal causal mechanism. [Stage 2A verified summary](../outputs/stage2/stage2a_checks_summary.json)

Post-Monsoon is October 1–December 31, Winter/Early-Spring is January 1–March 15 and Peak Pre-Monsoon is March 16–June 15, all inclusive. The common archive cutoff is October 31, 2026. Burned cells have at least one distinct fire-day in the named season over 2024–2026. Higher raw predictor values rank as more likely to burn.

| Forest mask | Season | Burned / mask cells (%) | `south_pct` | `p19_23_ndmi` | `p19_23_ndvi` | `wc_tree_pct` | `dw_tree_prob` | `slope_deg` | `road_dist_m` | `elev_m` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tree-Dominated Land | Post-Monsoon | 295 / 10,015 (2.95%) | 0.6792 | 0.6192 | 0.5943 | 0.6081 | 0.6171 | 0.5405 | 0.5693 | 0.6661 |
| Tree-Dominated Land | Winter / Early-Spring | 861 / 10,015 (8.60%) | 0.6039 | 0.4931 | 0.4922 | 0.5094 | 0.5185 | 0.5003 | 0.5582 | 0.5285 |
| Tree-Dominated Land | Peak Pre-Monsoon | 3,764 / 10,015 (37.58%) | 0.5264 | 0.6264 | 0.6198 | 0.6177 | 0.6149 | 0.5866 | 0.5757 | 0.5298 |
| Dense-Canopy Forest | Post-Monsoon | 211 / 5,378 (3.92%) | 0.7089 | 0.5541 | 0.4967 | 0.5635 | 0.5223 | 0.5237 | 0.5416 | 0.6224 |
| Dense-Canopy Forest | Winter / Early-Spring | 498 / 5,378 (9.26%) | 0.6277 | 0.4576 | 0.4357 | 0.4930 | 0.4628 | 0.4844 | 0.5326 | 0.5291 |
| Dense-Canopy Forest | Peak Pre-Monsoon | 2,427 / 5,378 (45.13%) | 0.5260 | 0.5766 | 0.5554 | 0.5650 | 0.5487 | 0.5686 | 0.5572 | 0.5087 |

### Sensitivity of accessibility thresholds

Across all nine road-distance and slope combinations, accessible-cell density stayed below the core average (0.786×–0.998×). At 1,000 m and 30°, 1,167 of 3,493 pine peak fire-days remain outside the accessible selection (33.41%). That selection also leaves 2,966 of 5,292 core peak fire-days outside it (56.05%) and 7,045 of 12,588 core cells outside it (55.97%). Both core complements include land outside Tree-Dominated Pine. Density is the accessible share of core fire-days divided by the accessible share of core cells. [Stage 2A verified summary](../outputs/stage2/stage2a_checks_summary.json)

| Road max (m) | Slope max (°) | Accessible / core cells (%) | Accessible / pine cells (%) | Fire-days / core fire-days (%) | Fire-days / pine fire-days (%) | Density/core |
| --- | --- | --- | --- | --- | --- | --- |
| 250 | 20 | 732 / 12,588 (5.82%) | 732 / 7,225 (10.13%) | 242 / 5,292 (4.57%) | 242 / 3,493 (6.93%) | 0.786× |
| 250 | 25 | 1,783 / 12,588 (14.16%) | 1,783 / 7,225 (24.68%) | 599 / 5,292 (11.32%) | 599 / 3,493 (17.15%) | 0.799× |
| 250 | 30 | 2,439 / 12,588 (19.38%) | 2,439 / 7,225 (33.76%) | 887 / 5,292 (16.76%) | 887 / 3,493 (25.39%) | 0.865× |
| 500 | 20 | 1,152 / 12,588 (9.15%) | 1,152 / 7,225 (15.94%) | 404 / 5,292 (7.63%) | 404 / 3,493 (11.57%) | 0.834× |
| 500 | 25 | 2,848 / 12,588 (22.62%) | 2,848 / 7,225 (39.42%) | 1,014 / 5,292 (19.16%) | 1,014 / 3,493 (29.03%) | 0.847× |
| 500 | 30 | 3,967 / 12,588 (31.51%) | 3,967 / 7,225 (54.91%) | 1,581 / 5,292 (29.88%) | 1,581 / 3,493 (45.26%) | 0.948× |
| 1000 | 20 | 1,550 / 12,588 (12.31%) | 1,550 / 7,225 (21.45%) | 565 / 5,292 (10.68%) | 565 / 3,493 (16.18%) | 0.867× |
| 1000 | 25 | 3,924 / 12,588 (31.17%) | 3,924 / 7,225 (54.31%) | 1,488 / 5,292 (28.12%) | 1,488 / 3,493 (42.60%) | 0.902× |
| 1000 | 30 | 5,543 / 12,588 (44.03%) | 5,543 / 7,225 (76.72%) | 2,326 / 5,292 (43.95%) | 2,326 / 3,493 (66.59%) | 0.998× |

## Substantiated within the fitted models — conditional associations and predictive performance

### Stage 2A conditional GLM results

The centered squared-elevation coefficient was negative in all eight fits, showing concavity in the fitted conditional log-rate and log-odds responses. The turning points below recover the original elevation scale using the two elevation coefficients and the saved Stage 1 mask-specific centers and standard deviations. They describe a conditional mid-elevation maximum within these models. A species-specific elevation optimum would require separate evidence.

On Tree-Dominated Land in 2024–2026, built-up cover was strongly negative (−0.1988 Poisson, −0.2343 logistic), south-facing fraction was positive (+0.1132, +0.1650), and road distance had small positive coefficients (+0.0357, +0.0355). Dense-Canopy corresponding road coefficients were +0.0571 and +0.0526. The adjusted road association remains positive. Its standardized coefficient and the unadjusted Spearman correlation use different scales.

TD fits use 10,015 cells each and DC fits use 5,378. P is change in log peak fire-days per year and L is change in log odds of at least one peak fire-day, both per one standard deviation of the predictor within the mask. [Stage 2A verified summary](../outputs/stage2/stage2a_checks_summary.json)

| Predictor | TD 19–23 P | TD 19–23 L | TD 24–26 P | TD 24–26 L | DC 19–23 P | DC 19–23 L | DC 24–26 P | DC 24–26 L |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `elev_m` | -0.0249 | -0.1316 | -0.0413 | -0.0848 | -0.0492 | -0.1864 | -0.0661 | -0.1127 |
| `elev_m_sq` | -0.1201 | -0.2321 | -0.1033 | -0.1475 | -0.1338 | -0.2905 | -0.1416 | -0.1901 |
| `slope_deg` | +0.0946 | +0.1792 | +0.1386 | +0.1849 | +0.0697 | +0.1616 | +0.1240 | +0.1691 |
| `south_pct` | +0.1294 | +0.2359 | +0.1132 | +0.1650 | +0.0897 | +0.1895 | +0.0698 | +0.0997 |
| `road_dist_m` | +0.0724 | +0.1590 | +0.0357 | +0.0355 | +0.0821 | +0.1969 | +0.0571 | +0.0526 |
| `wc_tree_pct` | +0.0963 | +0.0744 | +0.0802 | +0.0524 | +0.0934 | +0.1447 | +0.0637 | +0.0352 |
| `dw_tree_prob` | +0.1119 | +0.2478 | -0.0069 | +0.0007 | -0.0691 | -0.1174 | -0.0395 | -0.0696 |
| `dw_built_prob` | -0.1753 | -0.1678 | -0.1988 | -0.2343 | -0.1657 | -0.1879 | -0.0993 | -0.1467 |
| `p19_23_ndmi` | +0.1367 | +0.2366 | +0.2187 | +0.3738 | +0.1124 | +0.2105 | +0.1441 | +0.2823 |

| Conditional elevation maximum (m) | TD 19–23 P | TD 19–23 L | TD 24–26 P | TD 24–26 L | DC 19–23 P | DC 19–23 L | DC 24–26 P | DC 24–26 L |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Calculated from standardized coefficients | 1,402.7 | 1,321.5 | 1,359.2 | 1,319.6 | 1,447.2 | 1,381.4 | 1,423.5 | 1,393.2 |

### Stage 2B spatial validation

All trained model/domain comparisons had higher pooled Spearman ρ under random CV than spatial CV. The random-minus-spatial difference ranged from about +0.014 to +0.052. Baseline A's score is fixed and its difference is zero. Both schemes use five folds, with spatial folds grouped by 10 km `tile_id`. Random folds are diagnostic and retain nearby cells across splits. Capture entries are percentages of the row's historical peak fire-day denominator. The top sets use the ceiling of mask cell count times 10% or 20%. [Stage 2B locked summary](../outputs/stage2/stage2b_model_summary.json)

Baseline A and Model 2 used 2019–2020 fire history to score 2021–2023 within the historical folds. Model 2 scaled two-year burn-year counts and FRP sums by 5/2 to match five-year exposure, then used the original 2019–2023 history for held-out scoring. Baseline B and Models 1a and 1b used the 2019–2023 target in historical CV. Compare spatial and random CV within the same model and target window. Historical validation is retrospective because the cached canopy and NDMI composites include years in the historical label window.

| Domain | Model | Historical target | Cells | Peak fire-days | ρ spatial/random | Δρ random−spatial | AUC spatial/random | Top 10% spatial/random | Top 20% spatial/random |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tree-Dominated Land | A · Historical fires only | 2021–2023 | 10,015 | 5,172 | 0.1379 / 0.1379 | +0.0000 | 0.5567 / 0.5567 | 13.80% / 13.80% | 27.07% / 27.07% |
| Tree-Dominated Land | B · Static terrain | 2019–2023 | 10,015 | 7,807 | 0.1522 / 0.2042 | +0.0519 | 0.5775 / 0.6043 | 13.09% / 14.28% | 24.57% / 27.19% |
| Tree-Dominated Land | 1a · Biophysical | 2019–2023 | 10,015 | 7,807 | 0.3638 / 0.3889 | +0.0251 | 0.6900 / 0.7033 | 17.93% / 19.38% | 33.92% / 34.70% |
| Tree-Dominated Land | 1b · Biophysical + NDMI | 2019–2023 | 10,015 | 7,807 | 0.3685 / 0.3950 | +0.0266 | 0.6923 / 0.7062 | 17.98% / 19.74% | 33.96% / 35.25% |
| Tree-Dominated Land | 2 · Biophysical + NDMI + history | 2021–2023 | 10,015 | 5,172 | 0.2974 / 0.3199 | +0.0225 | 0.6681 / 0.6796 | 16.86% / 18.37% | 32.66% / 34.01% |
| Tree-Dominated Pine | A · Historical fires only | 2021–2023 | 7,225 | 3,690 | 0.1266 / 0.1266 | +0.0000 | 0.5518 / 0.5518 | 13.38% / 13.38% | 26.39% / 26.39% |
| Tree-Dominated Pine | B · Static terrain | 2019–2023 | 7,225 | 5,661 | 0.1443 / 0.1898 | +0.0455 | 0.5753 / 0.5985 | 12.45% / 13.62% | 23.69% / 25.88% |
| Tree-Dominated Pine | 1a · Biophysical | 2019–2023 | 7,225 | 5,661 | 0.3478 / 0.3660 | +0.0183 | 0.6810 / 0.6907 | 17.89% / 19.17% | 33.16% / 33.81% |
| Tree-Dominated Pine | 1b · Biophysical + NDMI | 2019–2023 | 7,225 | 5,661 | 0.3561 / 0.3762 | +0.0201 | 0.6855 / 0.6959 | 18.11% / 19.70% | 33.37% / 34.39% |
| Tree-Dominated Pine | 2 · Biophysical + NDMI + history | 2021–2023 | 7,225 | 3,690 | 0.2781 / 0.2918 | +0.0137 | 0.6560 / 0.6624 | 16.64% / 18.27% | 32.20% / 32.28% |
| Accessible Pine | A · Historical fires only | 2021–2023 | 3,967 | 1,694 | 0.1053 / 0.1053 | +0.0000 | 0.5416 / 0.5416 | 13.39% / 13.39% | 26.71% / 26.71% |
| Accessible Pine | B · Static terrain | 2019–2023 | 3,967 | 2,622 | 0.1109 / 0.1444 | +0.0336 | 0.5570 / 0.5755 | 11.40% / 12.36% | 22.96% / 25.17% |
| Accessible Pine | 1a · Biophysical | 2019–2023 | 3,967 | 2,622 | 0.2840 / 0.3002 | +0.0161 | 0.6528 / 0.6616 | 17.01% / 16.90% | 32.27% / 32.80% |
| Accessible Pine | 1b · Biophysical + NDMI | 2019–2023 | 3,967 | 2,622 | 0.2951 / 0.3126 | +0.0175 | 0.6590 / 0.6690 | 17.16% / 17.09% | 31.77% / 32.91% |
| Accessible Pine | 2 · Biophysical + NDMI + history | 2021–2023 | 3,967 | 1,694 | 0.2163 / 0.2346 | +0.0183 | 0.6255 / 0.6355 | 16.77% / 14.76% | 30.64% / 32.23% |

| Model 1b depth | Minimum leaf (cells) | Tree-Dominated Land cells | Spatial CV ρ | Prespecified setting used |
| --- | --- | --- | --- | --- |
| 4 | 50 | 10,015 | 0.3685 | Yes |
| 3 | 50 | 10,015 | 0.3674 | No |
| 5 | 50 | 10,015 | 0.3683 | No |
| 4 | 30 | 10,015 | 0.3673 | No |
| 4 | 100 | 10,015 | 0.3637 | No |

### Stage 2B held-out discrimination and operational capture

The held-out ROC-AUC uses at least one observed peak fire-day as the positive class. Spearman ρ compares the scores with observed peak fire-days per cell per year. Capture denominators are all observed peak fire-days in the named domain. Fractions for Baseline A are exact expectations over cutoff ties. Other models break ties by ascending `cell_id`. The oracle ranks the same Accessible Pine cells using observed held-out counts and is a ceiling for this ranking metric. [Stage 2B locked summary](../outputs/stage2/stage2b_model_summary.json)

#### Tree-Dominated Land

10,015 cells and 4,841 peak fire-days. The top sets contain 1,002 and 2,003 cells.

| Model | Spearman ρ | ROC-AUC | Top 10% fire-days (% of domain) | Top 20% fire-days (% of domain) |
| --- | --- | --- | --- | --- |
| A · Historical fires only | 0.2137 | 0.6113 | 753.09 (15.56%) | 1,443.01 (29.81%) |
| B · Static terrain | 0.1707 | 0.5950 | 781 (16.13%) | 1,388 (28.67%) |
| 1a · Biophysical | 0.2803 | 0.6597 | 846 (17.48%) | 1,590 (32.84%) |
| 1b · Biophysical + NDMI | 0.2844 | 0.6621 | 859 (17.74%) | 1,577 (32.58%) |
| 2 · Biophysical + NDMI + history | 0.2841 | 0.6612 | 902 (18.63%) | 1,597 (32.99%) |

#### Tree-Dominated Pine

7,225 cells and 3,493 peak fire-days. The top sets contain 723 and 1,445 cells.

| Model | Spearman ρ | ROC-AUC | Top 10% fire-days (% of domain) | Top 20% fire-days (% of domain) |
| --- | --- | --- | --- | --- |
| A · Historical fires only | 0.2093 | 0.6086 | 541.63 (15.51%) | 1,022.65 (29.28%) |
| B · Static terrain | 0.1773 | 0.5967 | 586 (16.78%) | 1,031 (29.52%) |
| 1a · Biophysical | 0.2771 | 0.6566 | 617 (17.66%) | 1,145 (32.78%) |
| 1b · Biophysical + NDMI | 0.2831 | 0.6601 | 624 (17.86%) | 1,137 (32.55%) |
| 2 · Biophysical + NDMI + history | 0.2902 | 0.6636 | 669 (19.15%) | 1,198 (34.30%) |

#### Accessible Pine

3,967 cells and 1,581 peak fire-days. The top sets contain 397 and 794 cells.

| Model | Spearman ρ | ROC-AUC | Top 10% fire-days (% of domain) | Top 20% fire-days (% of domain) |
| --- | --- | --- | --- | --- |
| A · Historical fires only | 0.1833 | 0.5997 | 241.18 (15.25%) | 445.34 (28.17%) |
| B · Static terrain | 0.1131 | 0.5654 | 213 (13.47%) | 413 (26.12%) |
| 1a · Biophysical | 0.2264 | 0.6353 | 241 (15.24%) | 488 (30.87%) |
| 1b · Biophysical + NDMI | 0.2334 | 0.6392 | 246 (15.56%) | 492 (31.12%) |
| 2 · Biophysical + NDMI + history | 0.2413 | 0.6446 | 276 (17.46%) | 513 (32.45%) |
| Oracle ceiling | — | — | 696 (44.02%) | 1,093 (69.13%) |

The boosted models in the held-out tables show moderate absolute discrimination. Model 2's AUC is 0.6446 on Accessible Pine, and the highest AUC is 0.6621 on Tree-Dominated Land for Model 1b. On Accessible Pine, Model 2 achieves 39.66% of the top-10% oracle and 46.94% of the top-20% oracle, with ceilings of 44.02% and 69.13% of the domain's observed peak fire-days. At the top-10% cutoff, Model 2's 276 fire-days provide +29.6% relative lift over Static Terrain (213) and +14.4% over Historical Fires Only (241.18 expected). It also exceeds both at the 20% cutoff. These are retrospective ranking and capture results for the locked score set. No uncertainty interval accompanies the lift estimates. [Stage 2B locked summary](../outputs/stage2/stage2b_model_summary.json)

## Limited evidence for an independent NDMI contribution

NDMI was Model 1b's highest held-out permutation importance (+0.0926 mean ρ drop). The direct 1a→1b ablation gave +0.0042 ρ on Tree-Dominated Land and +0.0070 on Accessible Pine. Tree-Dominated Land top-20% capture changed by -0.27 percentage points. A fitted model can rely on a feature whose addition yields only a small gain over competing correlated predictors. Stage 2A documents strong collinearity with NDVI, WorldCover and Dynamic World tree probability. The combined evidence supports treating canopy and NDMI as a vegetation-continuity bundle. An independent winter-moisture contribution remains weakly supported. [Stage 2A verified summary](../outputs/stage2/stage2a_checks_summary.json) · [Stage 2B locked summary](../outputs/stage2/stage2b_model_summary.json)

The importance estimates use the held-out Tree-Dominated Land domain. Permutation is the mean and standard deviation of the Spearman drop over 10 repeats on 10,015 cells. TreeSHAP used a fixed sample of 1,000 cells per model, verified additive on the log fire-day rate scale. [Stage 2B locked summary](../outputs/stage2/stage2b_model_summary.json) · [SHAP summary plot](../outputs/stage2/stage2b_shap_summary.png)

| Model | Predictor | Permutation cells | Mean ρ drop | SD of ρ drop | SHAP cells | Mean absolute SHAP (log-rate) |
| --- | --- | --- | --- | --- | --- | --- |
| 1b | `p19_23_ndmi` | 10,015 | +0.0926 | 0.0051 | 1,000 | 0.1850 |
| 1b | `dw_tree_prob` | 10,015 | +0.0506 | 0.0041 | 1,000 | 0.1389 |
| 1b | `dw_built_prob` | 10,015 | +0.0475 | 0.0053 | 1,000 | 0.1964 |
| 1b | `elev_m` | 10,015 | +0.0247 | 0.0030 | 1,000 | 0.1009 |
| 1b | `dw_shrub_prob` | 10,015 | +0.0209 | 0.0040 | 1,000 | 0.1039 |
| 1b | `south_pct` | 10,015 | +0.0171 | 0.0020 | 1,000 | 0.0916 |
| 1b | `wc_tree_pct` | 10,015 | +0.0130 | 0.0023 | 1,000 | 0.0718 |
| 1b | `slope_deg` | 10,015 | +0.0079 | 0.0008 | 1,000 | 0.0829 |
| 1b | `road_dist_m` | 10,015 | +0.0025 | 0.0010 | 1,000 | 0.0439 |
| 2 | `p19_23_ndmi` | 10,015 | +0.0707 | 0.0036 | 1,000 | 0.1513 |
| 2 | `dw_built_prob` | 10,015 | +0.0560 | 0.0056 | 1,000 | 0.2184 |
| 2 | `dw_tree_prob` | 10,015 | +0.0394 | 0.0043 | 1,000 | 0.0977 |
| 2 | `wc_tree_pct` | 10,015 | +0.0195 | 0.0021 | 1,000 | 0.0718 |
| 2 | `dw_shrub_prob` | 10,015 | +0.0175 | 0.0044 | 1,000 | 0.0997 |
| 2 | `elev_m` | 10,015 | +0.0156 | 0.0030 | 1,000 | 0.1075 |
| 2 | `slope_deg` | 10,015 | +0.0131 | 0.0012 | 1,000 | 0.1040 |
| 2 | `south_pct` | 10,015 | +0.0085 | 0.0013 | 1,000 | 0.0612 |
| 2 | `peak_frp_sum_19_23` | 10,015 | +0.0062 | 0.0005 | 1,000 | 0.0444 |
| 2 | `road_dist_m` | 10,015 | +0.0049 | 0.0010 | 1,000 | 0.0548 |
| 2 | `peak_fire_days_per_yr_19_23` | 10,015 | +0.0017 | 0.0006 | 1,000 | 0.0252 |
| 2 | `peak_burn_years_19_23` | 10,015 | +0.0000 | 0.0000 | 1,000 | 0.0000 |

## Unsubstantiated causal attribution — roads and settlement

Road distance ranked last in Model 1b's permutation importance (+0.0025 mean ρ drop), with mean absolute SHAP of 0.0439. Built-up probability had the largest mean absolute SHAP in both models (0.1964 in 1b and 0.2184 in 2). Combined with the negative road-distance/built-cover rank correlation and the small conditional road coefficients, the results are consistent with a shared gradient of settlement proximity, terrain and canopy. The analyses do not separate that gradient into causal effects of settlements, fuel collection, suppression or road infrastructure. Stage 3–4 may still use road access for logistics. Direct claims that proximity to asphalt changes fire risk require a separate design. [Stage 2A verified summary](../outputs/stage2/stage2a_checks_summary.json) · [Stage 2B locked summary](../outputs/stage2/stage2b_model_summary.json)

## Locked Stage 3–4 handoff

The [MILP risk-score CSV](../outputs/stage2/almora_stage2_risk_scores.csv) contains all 12,588 core cells. Risk-score units are expected peak fire-days per cell per year. The 2,573 cells outside Tree-Dominated Land are out-of-domain extrapolations for the trained models and are excluded from MILP set A. Keep existing masks and access constraints when building the downstream baseline ladder. The holdout has already been evaluated. Use this frozen score set for Stage 3–4. [Stage 2B locked summary](../outputs/stage2/stage2b_model_summary.json)

| Field | Locked downstream use | Units |
| --- | --- | --- |
| `r_hat_full_ml` | Primary Stage 3–4 risk input (Model 2) | Peak fire-days/cell/year |
| `r_hat_bio_ndmi` | Fire-history-free sensitivity (Model 1b) | Peak fire-days/cell/year |
| `r_hat_static_terrain` | Stage 4 Baseline 2 (Baseline B) | Peak fire-days/cell/year |
