# Stage 3 findings and analysis

**CLOSED / LOCKED as of 2026-11-30.** The policy zones, figures and targeting benchmarks use the frozen Stage 1–2 inputs. Evaluation uses published, held-out 2024–2026 peak fire-days (March 16–June 15). The closeout reads the published Stage 3 tables. [Verified Stage 3 JSON](../outputs/stage3/stage3_policy_summary.json)

## Substantiated held-out evaluation — equal-area targeting

All seven strategies rank the same 3,967 Accessible Pine cells (991.75 nominal km²). The budget uses the ceiling of K times 3,967 cells at 0.25 nominal km² per cell. Observed capture counts fire-days in selected cells and uses 1,581 Accessible Pine fire-days as its denominator. The core denominator is 5,292 peak fire-days. Random uses the exact uniform expectation. Biomass-Only and Historical Fires average across score ties at each cutoff. The other methods break ties by ascending `cell_id`. The hindsight oracle ranks observed fire-days. [Verified Stage 3 JSON](../outputs/stage3/stage3_policy_summary.json)

| K | Budget cells (nominal km²) | Random | Biomass-Only | Static Terrain | Historical Fires | Biophysical ML (1b) | Full ML (2) | Oracle |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 5% | 199 (49.75) | 79.31 (5.02%) | 111.16 (7.03%) | 105.00 (6.64%) | 134.07 (8.48%) | 112.00 (7.08%) | 144.00 (9.11%) | 445.00 (28.15%) |
| 10% | 397 (99.25) | 158.22 (10.01%) | 216.00 (13.66%) | 213.00 (13.47%) | 241.18 (15.25%) | 246.00 (15.56%) | 276.00 (17.46%) | 696.00 (44.02%) |
| 15% | 596 (149.00) | 237.53 (15.02%) | 347.00 (21.95%) | 311.00 (19.67%) | 348.84 (22.06%) | 377.00 (23.85%) | 397.00 (25.11%) | 895.00 (56.61%) |
| 20% | 794 (198.50) | 316.44 (20.02%) | 449.50 (28.43%) | 413.00 (26.12%) | 445.34 (28.17%) | 492.00 (31.12%) | 513.00 (32.45%) | 1,093.00 (69.13%) |
| 25% | 992 (248.00) | 395.35 (25.01%) | 560.00 (35.42%) | 502.00 (31.75%) | 541.63 (34.26%) | 592.00 (37.44%) | 609.00 (38.52%) | 1,291.00 (81.66%) |
| 30% | 1,191 (297.75) | 474.66 (30.02%) | 641.00 (40.54%) | 606.00 (38.33%) | 638.41 (40.38%) | 696.00 (44.02%) | 699.00 (44.21%) | 1,490.00 (94.24%) |

Strategy entries are captured fire-days (percentage of 1,581 Accessible Pine fire-days). Exact rational expectations are preserved in the JSON. [Capture curves](../outputs/stage3/fig1_greedy_capture_curves.png)

| K | Full ML relative lift vs Biomass-Only | Full ML share of 5,292 core fire-days | Full ML share of same-budget oracle |
| --- | --- | --- | --- |
| 5% | +29.55% | 2.72% | 32.36% |
| 10% | +27.78% | 5.22% | 39.66% |
| 15% | +14.41% | 7.50% | 44.36% |
| 20% | +14.13% | 9.69% | 46.94% |
| 25% | +8.75% | 11.51% | 47.17% |
| 30% | +9.05% | 13.21% | 46.91% |

Biomass-Only outperformed both Random and Static Terrain at all six budgets, making it a stronger risk-agnostic baseline for the Stage 4 comparison. Full ML led all non-oracle strategies at every tested K. Relative improvement over Biomass-Only was +29.5% at K=5%, +27.8% at K=10%, +14.1% at K=20% and +9.0% at K=30%. At K=20%, Full ML captured 513 peak fire-days, or 32.45% of Accessible Pine fire-days, 9.69% of core fire-days and 46.94% of hindsight-oracle capture. These comparisons describe observed concentration at equal cell budgets. An intervention effect would require separate evidence. [Verified Stage 3 JSON](../outputs/stage3/stage3_policy_summary.json)

## Substantiated policy-overlay evidence — access limits within the baseline domain

High predicted risk is the top 1,445 of 7,225 Tree-Dominated Pine cells by the frozen Model 2 score (361.25 nominal km²). Baseline accessibility requires a drivable road within 500 m and slope at most 30°. The six primary rows reconcile to exactly 12,588 cells and 5,292 peak fire-days. The four pine rows account for 3,493 fire-days and the two accessible rows account for 1,581. Non-pine rows contribute zero to the pine fire-day numerator. Mean risk is reported in predicted peak fire-days per cell per year. Density is the observed share of core fire-days divided by the share of core cells. [Verified Stage 3 JSON](../outputs/stage3/stage3_policy_summary.json)

| Zone | Cells | Nominal area (km²) | % of core cells | Mean risk (fire-days/cell/year) | Observed fire-days | % of pine fire-days | % of core fire-days | Density/core |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 · High-Risk Accessible Pine | 303 | 75.75 | 2.41% | 0.2734 | 211 | 6.04% | 3.99% | 1.656× |
| 2 · High-Risk Inaccessible Pine | 1,142 | 285.50 | 9.07% | 0.3079 | 987 | 28.26% | 18.65% | 2.056× |
| 3 · Lower-Risk Accessible Pine | 3,664 | 916.00 | 29.11% | 0.1312 | 1,370 | 39.22% | 25.89% | 0.889× |
| 4 · Lower-Risk Inaccessible Pine | 2,116 | 529.00 | 16.81% | 0.1551 | 925 | 26.48% | 17.48% | 1.040× |
| 5 · Other Tree-Dominated (Non-Pine elevation) | 2,790 | 697.50 | 22.16% | 0.1827 | 1,348 | 0.00% | 25.47% | 1.149× |
| 6 · Non-Tree-Dominated Core | 2,573 | 643.25 | 20.44% | N/A | 451 | 0.00% | 8.52% | 0.417× |
| Total | 12,588 | 3,147.00 | 100.00% | — | 5,292 | 100.00% | 100.00% | 1.000× |

Zone 2 includes 1,142 of 1,445 high-predicted-risk cells (79.0%) and has 2.056× the core fire-day density. In the Dense-Canopy sensitivity, Zone 2 includes 680 of 743 high-predicted-risk cells (91.5%). Even selecting every baseline-accessible pine cell could cover only 1,581 of 5,292 core fire-days (29.88%). This is the observed exposure ceiling for harvesting restricted to that mask, before any budget, routing, collection or hub constraint. It does not estimate avoided fires. [Policy zones map](../outputs/stage3/fig3_policy_zones_map.png) · [Interactive Zones 1–2](../outputs/stage3/stage3_policy_overlay_map.html)

The Dense-Canopy sensitivity uses 3,713 pine cells and 2,267 observed pine fire-days. Its high-risk threshold selects 743 cells. Core denominators remain 12,588 cells and 5,292 fire-days. The sensitivity retains 2 cells outside Model 2's Tree-Dominated training domain.

| Zone | Cells | Nominal area (km²) | % of core cells | Mean risk (fire-days/cell/year) | Observed fire-days | % of pine fire-days | % of core fire-days | Density/core |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 · High-Risk Accessible Pine | 63 | 15.75 | 0.50% | 0.3070 | 51 | 2.25% | 0.96% | 1.926× |
| 2 · High-Risk Inaccessible Pine | 680 | 170.00 | 5.40% | 0.3343 | 635 | 28.01% | 12.00% | 2.221× |
| 3 · Lower-Risk Accessible Pine | 1,664 | 416.00 | 13.22% | 0.1769 | 814 | 35.91% | 15.38% | 1.164× |
| 4 · Lower-Risk Inaccessible Pine | 1,306 | 326.50 | 10.37% | 0.2069 | 767 | 33.83% | 14.49% | 1.397× |

## Substantiated spatial evidence and model-design implication — fragmentation

Under rook adjacency, Zone 1 has 221 patches and 168 of 303 cells (55.45%) are isolated singletons. The Greedy Top-20% Accessible Pine selection has 419 patches and 302 of 794 cells (38.04%) are isolated singletons. Rook connectivity requires a shared 500 m edge. Queen connectivity also includes corner contacts. Each shared rook edge is counted once and nominal patch area equals the patch cell count times 0.25 km². [Verified Stage 3 JSON](../outputs/stage3/stage3_policy_summary.json)

| Selection | Adjacency | Selected cells | Patches | Singletons / selected cells (%) | Median patch cells (km²) | Largest patch cells (km²) | Shared rook edges |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Zone 1 | Rook (4-neighbor) | 303 | 221 | 168 / 303 (55.45%) | 1 (0.25) | 6 (1.50) | 83 |
| Zone 1 | Queen (8-neighbor) | 303 | 191 | 134 / 303 (44.22%) | 1 (0.25) | 9 (2.25) | 83 |
| Greedy Top-20% Accessible Pine | Rook (4-neighbor) | 794 | 419 | 302 / 794 (38.04%) | 1 (0.25) | 31 (7.75) | 401 |
| Greedy Top-20% Accessible Pine | Queen (8-neighbor) | 794 | 323 | 205 / 794 (25.82%) | 1 (0.25) | 42 (10.50) | 401 |

The observed fragmentation motivates testing hub clustering and a contiguity layer for Stage 4 assignments (`u_ik`) against the area-matched greedy benchmark. Grid adjacency characterizes spatial cohesion. Routed hauling cost and the value of enforcing contiguity require separate Stage 4 evaluation.

## Literature context and scope of inference

Gawande, Halba and Arora (2023) optimized the Almora pine-needle-to-electricity supply chain for transport distance, costs and emissions across densification scenarios. Halba and Arora (online 2024, issue 2025) assessed plant siting, transport, supply losses and the economic and environmental performance of pine-needle gasification. Both studies motivate biomass supply-chain planning and discuss fire concerns. [Gawande et al. (2023)](https://doi.org/10.1016/B978-0-443-15274-0.50538-2) · [Halba and Arora (2024/2025)](https://link.springer.com/article/10.1007/s11356-024-33592-4)

Stage 3's Biomass-Only comparator captures the supply-first aspect of that literature by ranking a tree-cover proxy without a fire-risk score. It is an equal-area comparator, with no claim to reproduce either study's complete logistics model. The Stage 3–4 design applies the Almora slope and road-access masks and uses frozen risk scores evaluated against held-out 2024–2026 fire-days. Field collection feasibility, biomass yields, costs and causal effects of collection remain outside this validation. [Locked Stage 2 handoff](stage2_findings_and_analysis.md#locked-stage-34-handoff) · [Verified Stage 3 JSON](../outputs/stage3/stage3_policy_summary.json)
