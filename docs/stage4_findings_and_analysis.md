# Stage 4 findings and analysis

**CLOSED / LOCKED as of 2026-11-30.** The computational pipeline closes with budgeted clearing and contiguity in Stage 4A and capacity-constrained hub siting and road haul in Stage 4B. Both layers use the frozen Stage 2 risk scores and the Stage 3 Accessible Pine domain of 3,967 cells. Evaluation uses held-out 2024–2026 peak fire-days (March 16–June 15). The accessible and core denominators are 1,581 and 5,292 fire-days. Each selected cell represents 0.25 nominal km². [Stage 4A summary](../outputs/stage4/stage4a_milp_summary.json) · [Stage 4B summary](../outputs/stage4/stage4b_hubs_summary.json)

## Stage 4A — Layer 1 budgeted clearing and contiguity

### Substantiated held-out evaluation — baseline ladder

The Medium cost budget is 5%, 10%, 15% or 20% of the cost to clear the full accessible domain. The six operational methods are shown alongside the hindsight Oracle. Entries are observed peak fire-days and the share of 1,581 accessible fire-days. Random entries are means across 200 permutations. [Baseline ladder](../outputs/stage4/stage4a_baseline_ladder.csv)

| Budget | B0 Random | B1 Biomass/Cost-Only | B2 Static Terrain | ML Greedy | Model 2 MILP, λ=0 | Model 1b MILP | Oracle |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 5% | 79.30 (5.02%) | 120 (7.59%) | 89 (5.63%) | 133 (8.41%) | 139 (8.79%) | 109 (6.89%) | 446 (28.21%) |
| 10% | 159.16 (10.07%) | 220 (13.92%) | 184 (11.64%) | 258 (16.32%) | 267 (16.89%) | 240 (15.18%) | 712 (45.03%) |
| 15% | 237.865 (15.05%) | 333 (21.06%) | 280 (17.71%) | 378 (23.91%) | 387 (24.48%) | 365 (23.09%) | 925 (58.51%) |
| 20% | 318.12 (20.12%) | 447 (28.27%) | 379 (23.97%) | 494 (31.25%) | 473 (29.92%) | 465 (29.41%) | 1,125 (71.16%) |

Model 2's λ=0 knapsack captured only 6, 9 and 9 more held-out fire-days than ML Greedy at 5%, 10% and 15% budget. At 20% it captured 21 fewer, a **−1.33 percentage-point** difference. The objective optimizes predicted risk, so the result offers no uniform improvement in observed capture over a greedy allocation. Model 2's selected-cell Jaccard with B1 was **7.05%, 19.34%, 24.04% and 30.27%** across the four budgets. The overlap is the intersection divided by the union of selected cell IDs. [Baseline ladder](../outputs/stage4/stage4a_baseline_ladder.csv) · [Overlap and cost sweep](../outputs/stage4/stage4a_jaccard_and_cost_sweep.csv)

### Scenario sensitivity — Low, Medium and High clearing costs

The clearing proxy is `1 + α × slope_deg/30 + β × road_dist_m/500`. The budget is a percentage of the full accessible-domain cost under the same coefficients. Entries are held-out peak fire-days. The tested cost sweeps preserve Model 2's advantage over B1 and Static Terrain, while ML Greedy leads Model 2 at all three 20% budget settings. [Overlap and cost sweep](../outputs/stage4/stage4a_jaccard_and_cost_sweep.csv)

| Cost regime | α, β | Budget | B1 | B2 | ML Greedy | Model 2 MILP | Oracle | Model 2 vs B1 Jaccard |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Low | 0.25, 0.25 | 10% | 215 | 191 | 266 | 281 | 705 | 15.66% |
| Low | 0.25, 0.25 | 20% | 427 | 380 | 499 | 486 | 1,113 | 32.28% |
| Medium | 0.50, 0.50 | 10% | 220 | 184 | 258 | 267 | 712 | 19.34% |
| Medium | 0.50, 0.50 | 20% | 447 | 379 | 494 | 473 | 1,125 | 30.27% |
| High | 1.00, 1.00 | 10% | 229 | 185 | 252 | 259 | 721 | 22.19% |
| High | 1.00, 1.00 | 20% | 444 | 381 | 486 | 485 | 1,140 | 30.65% |

### Substantiated spatial result — contiguity

The contiguity layer rewards shared rook edges. The singleton share uses selected cells as its denominator. Larger tested weights (0.30–0.50) reduced rook-connected patches by **64.36%–84.41%** and brought singleton shares from **37.13%–47.33%** to **1.12%–7.09%**. At multiplier 0.30 the 10% plan lost three observed fire-days (−0.19 pp of accessible exposure) and the 20% plan gained seven (+0.44 pp). The 0.50 plans lost four and eleven fire-days. These grid-based fragmentation results support crew-planning comparisons. Rook adjacency is a spatial proxy for field-operable connectivity. [Contiguity sweep](../outputs/stage4/stage4a_contiguity_sweep.csv) · [Contiguity map](../outputs/stage4/fig4a_contiguity_and_diff_map.png)

| Budget | λ multiplier | Selected cells | Rook patches | Singleton cells (% of selected) | Observed fire-days | Change vs λ=0 |
| --- | --- | --- | --- | --- | --- | --- |
| 10% | 0.00 | 393 | 249 | 186 (47.33%) | 267 | 0 |
| 10% | 0.05 | 394 | 212 | 150 (38.07%) | 280 | +13 |
| 10% | 0.15 | 394 | 151 | 89 (22.59%) | 269 | +2 |
| 10% | 0.30 | 395 | 86 | 28 (7.09%) | 264 | −3 |
| 10% | 0.50 | 399 | 45 | 9 (2.26%) | 263 | −4 |
| 20% | 0.00 | 781 | 404 | 290 (37.13%) | 473 | 0 |
| 20% | 0.05 | 781 | 348 | 226 (28.94%) | 471 | −2 |
| 20% | 0.15 | 785 | 254 | 140 (17.83%) | 473 | 0 |
| 20% | 0.30 | 794 | 144 | 47 (5.92%) | 480 | +7 |
| 20% | 0.50 | 806 | 63 | 9 (1.12%) | 462 | −11 |

## Stage 4B — Layer 2 road routing and briquette hubs

### Verified network result — Himalayan road circuity

The cached OSM graph retained all 1,536 nodes and 1,703 simplified undirected edges in one component. The candidate-site screen retained 25 sites at least 5 km apart. Road length was **2.35×** straight-line distance at the median and **2.56×** at the mean over 99,069 cell–hub pairs at least 1 km apart. Road haul starts at the road node nearest each cell centroid. The separate centroid-to-node offset was **0.79 km** at the median, **0.95 km** at the mean and **1.81 km** at the 90th percentile. The haul term excludes this offset. The graph represents drivable OSM paths without modeled one-way restrictions. [Network and routing audit](../outputs/stage4/stage4b_hubs_summary.json) · [GraphML](../outputs/stage4/cache/almora_drive_network.graphml)

### Modeled deployment regimes

The policy-current micro case tests up to seven hubs at 90 tonnes/year per hub and a 10% combined cost cap, yielding a **630 tonnes/year modeled feedstock ceiling**. The Principal Scientific Adviser source reports a briquette **output** of 1 tonne/day. The announcement cited by Garhwal Post covers seven units across multiple Uttarakhand forest divisions. The case assumes 90 operating days and provides a policy-scale scenario, with actual feedstock throughput and installed Almora capacity left unverified. [Principal Scientific Adviser](https://www.psa.gov.in/livelihood/9923) · [Garhwal Post](https://garhwalpost.in/forest-dept-to-establish-7-new-pirul-briquette-units-for-prevention-of-forest-fires/)

The regional case tests 3, 5 or 7 hubs at **2,000 tonnes/year per hub** and combined clearing and road-haul caps of 10%, 15% and 20% of the same **6,267.2643 normalized units**. The objective subtracts clearing-plus-haul cost multiplied by 0.01 tonnes per cost unit for B1 or by `1e-5 × mean eligible score` for each risk model and the Oracle. The weighted penalty favors cheaper feasible plans with equal primary benefit and may reorder plans whose primary benefits are close enough. The optimizer reports the gap for this penalized objective. The Oracle exposure denominator is the joint objective bound adjusted by the maximum possible cost penalty and floored to an integer fire-day count. All non-Oracle selections were frozen before held-out fire-days were read. [Stage 4B summary](../outputs/stage4/stage4b_hubs_summary.json)

### Substantiated held-out evaluation — clearing and haul

The cost-penalized rerun produced a mean B1 road haul of **7.86 km** in the micro case (previously 27.26 km) and **7.97 km** in the three-hub regional case (previously 21.40 km). Those plans used **100.00%** and **99.98%** of their hub-cap capacity. In the five-hub case, Model 2 selected **462 cells**, routed **9,989.85 tonnes/year** and captured **286** held-out fire-days, versus **216** under B1 (+32.4% relative difference). The fire-day counts measure exposure within selected cells. [Micro results](../outputs/stage4/stage4b_regime_a_micro.csv) · [Regional results](../outputs/stage4/stage4b_regime_b_regional.csv)

### Table 1 — Regime A · Micro-units

Utilization uses opened-hub capacity. Hauls are weighted by tonnes. Fire-day shares use 1,581 Accessible Pine and 5,292 core fire-days. Oracle share uses the certified integer upper bound. Hub overlap is intersection/union versus B1.

| K / B | Method | Open | Cells (km²) | Tonnes/yr | Capacity used | Road / straight km | Fire-days (% accessible / % core / % oracle) | Cell Jaccard vs B1 | Hub overlap | Status / gap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 7 / 10% | B1 · Biomass/Cost-Only | 7 | 27 (6.75) | 629.99 | 100.00% | 7.86 / 3.49 | 9 (0.57% / 0.17% / 8.49%) | 100.00% | 7/7 | Gap certified via refinement / 0.01% |
| 7 / 10% | B2 · Static Terrain | 7 | 47 (11.75) | 629.92 | 99.99% | 22.90 / 9.01 | 24 (1.52% / 0.45% / 22.64%) | 0.00% | 2/12 | Gap target met / 0.04% |
| 7 / 10% | Proposed · Model 2 | 7 | 39 (9.75) | 629.61 | 99.94% | 25.52 / 10.04 | 24 (1.52% / 0.45% / 22.64%) | 0.00% | 7/7 | Gap target met / 0.08% |
| 7 / 10% | Oracle | 7 | 37 (9.25) | 629.99 | 100.00% | 22.07 / 8.39 | 106 (6.70% / 2.00% / 100.00%) | 0.00% | 4/10 | Gap target met / 0.00% |

### Table 2 — Regime B · Regional hubs

Utilization uses opened-hub capacity. Hauls are weighted by tonnes. Fire-day shares use 1,581 Accessible Pine and 5,292 core fire-days. Oracle share uses the certified integer upper bound. Hub overlap is intersection/union versus B1.

| K / B | Method | Open | Cells (km²) | Tonnes/yr | Capacity used | Road / straight km | Fire-days (% accessible / % core / % oracle) | Cell Jaccard vs B1 | Hub overlap | Status / gap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3 / 10% | B1 · Biomass/Cost-Only | 3 | 261 (65.25) | 5,998.52 | 99.98% | 7.97 / 4.31 | 117 (7.40% / 2.21% / 20.89%) | 100.00% | 3/3 | Gap target met / 0.02% |
| 3 / 10% | B2 · Static Terrain | 3 | 345 (86.25) | 5,997.96 | 99.97% | 14.18 / 6.45 | 119 (7.53% / 2.25% / 21.25%) | 10.38% | 2/4 | Gap target met / 0.04% |
| 3 / 10% | Proposed · Model 2 | 3 | 293 (73.25) | 5,984.25 | 99.74% | 22.22 / 10.31 | 184 (11.64% / 3.48% / 32.86%) | 3.36% | 0/6 | Gap target met / 0.21% |
| 3 / 10% | Sensitivity · Model 1b | 3 | 271 (67.75) | 5,987.21 | 99.79% | 27.27 / 11.64 | 155 (9.80% / 2.93% / 27.68%) | 6.83% | 0/6 | Gap target met / 0.19% |
| 3 / 10% | Oracle | 3 | 320 (80.00) | 5,997.66 | 99.96% | 19.93 / 9.30 | 560 (35.42% / 10.58% / 100.00%) | 3.57% | 1/5 | Gap target met / 0.15% |
| 5 / 15% | B1 · Biomass/Cost-Only | 5 | 442 (110.50) | 9,988.33 | 99.88% | 8.61 / 4.77 | 216 (13.66% / 4.08% / 27.84%) | 100.00% | 5/5 | Gap target met / 0.12% |
| 5 / 15% | B2 · Static Terrain | 5 | 534 (133.50) | 9,989.80 | 99.90% | 11.32 / 5.60 | 231 (14.61% / 4.37% / 29.77%) | 13.62% | 3/7 | Gap target met / 0.10% |
| 5 / 15% | Proposed · Model 2 | 5 | 462 (115.50) | 9,989.85 | 99.90% | 17.88 / 8.31 | 286 (18.09% / 5.40% / 36.86%) | 14.87% | 2/8 | Gap certified via refinement / 0.42% |
| 5 / 15% | Sensitivity · Model 1b | 5 | 446 (111.50) | 9,972.45 | 99.72% | 18.89 / 8.48 | 277 (17.52% / 5.23% / 35.70%) | 14.29% | 2/8 | Gap target met / 0.23% |
| 5 / 15% | Oracle | 5 | 491 (122.75) | 9,383.92 | 93.84% | 17.97 / 8.59 | 776 (49.08% / 14.66% / 100.00%) | 7.49% | 2/8 | Gap target met / 0.05% |
| 7 / 20% | B1 · Biomass/Cost-Only | 7 | 630 (157.50) | 13,999.63 | 100.00% | 9.93 / 5.00 | 285 (18.03% / 5.39% / 29.50%) | 100.00% | 7/7 | Gap certified via capacity bound / 0.08% |
| 7 / 20% | B2 · Static Terrain | 7 | 713 (178.25) | 13,344.26 | 95.32% | 10.79 / 5.39 | 283 (17.90% / 5.35% / 29.30%) | 28.03% | 7/7 | Gap target met / 0.02% |
| 7 / 20% | Proposed · Model 2 | 7 | 642 (160.50) | 13,993.78 | 99.96% | 14.93 / 6.90 | 392 (24.79% / 7.41% / 40.58%) | 19.66% | 5/9 | Gap target met / 0.06% |
| 7 / 20% | Sensitivity · Model 1b | 7 | 622 (155.50) | 13,972.88 | 99.81% | 16.22 / 7.39 | 374 (23.66% / 7.07% / 38.72%) | 23.47% | 3/11 | Gap target met / 0.22% |
| 7 / 20% | Oracle | 7 | 678 (169.50) | 13,135.96 | 93.83% | 14.89 / 6.98 | 966 (61.10% / 18.25% / 100.00%) | 13.94% | 4/10 | Gap target met / 0.08% |

### Table 3 — Sensitivity at K=5, Q=2,000 tonnes/year, B=15%

Utilization is tonnes hauled divided by opened capacity. The fire-day share uses 1,581 Accessible Pine peak fire-days.

| Sweep | Value | Method | Hubs | Cells | Tonnes/yr | Capacity used | Road haul km | Fire-days (% accessible) | Status / gap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Pine fraction | 0.40 | B1 · Biomass/Cost-Only | 5 | 554 | 8,320.29 | 83.20% | 8.83 | 271 (17.14%) | Gap target met / 0.03% |
| Pine fraction | 0.40 | Proposed · Model 2 | 5 | 480 | 7,066.36 | 70.66% | 15.37 | 295 (18.66%) | Gap target met / 0.15% |
| Pine fraction | 0.60 | B1 · Biomass/Cost-Only | 5 | 442 | 9,988.33 | 99.88% | 8.61 | 216 (13.66%) | Gap target met / 0.12% |
| Pine fraction | 0.60 | Proposed · Model 2 | 5 | 462 | 9,989.85 | 99.90% | 17.88 | 286 (18.09%) | Gap certified via refinement / 0.42% |
| Pine fraction | 0.80 | B1 · Biomass/Cost-Only | 5 | 330 | 9,999.93 | 100.00% | 7.42 | 163 (10.31%) | Gap certified via refinement / 0.00% |
| Pine fraction | 0.80 | Proposed · Model 2 | 5 | 385 | 9,977.97 | 99.78% | 27.46 | 247 (15.62%) | Gap certified via refinement / 0.21% |
| Haul gamma | 0.20 | B1 · Biomass/Cost-Only | 5 | 438 | 9,999.99 | 100.00% | 10.50 | 220 (13.92%) | Gap certified via capacity bound / 0.07% |
| Haul gamma | 0.20 | Proposed · Model 2 | 5 | 487 | 9,988.84 | 99.89% | 24.94 | 314 (19.86%) | Gap certified via refinement / 0.23% |
| Haul gamma | 0.40 | B1 · Biomass/Cost-Only | 5 | 442 | 9,988.33 | 99.88% | 8.61 | 216 (13.66%) | Gap target met / 0.12% |
| Haul gamma | 0.40 | Proposed · Model 2 | 5 | 462 | 9,989.85 | 99.90% | 17.88 | 286 (18.09%) | Gap certified via refinement / 0.42% |
| Haul gamma | 0.80 | B1 · Biomass/Cost-Only | 5 | 453 | 9,994.06 | 99.94% | 6.20 | 219 (13.85%) | Gap target met / 0.06% |
| Haul gamma | 0.80 | Proposed · Model 2 | 5 | 436 | 9,369.15 | 93.69% | 11.90 | 301 (19.04%) | Gap target met / 0.19% |

The sensitivity rows hold the regional five-hub capacity and budget fixed. The pine-fraction sweep changes feedstock estimates, and the haul-coefficient sweep changes the weight of the road-haul term in the budget. The reference scenario appears in both sweeps and in the regional table. [Pine and haul sensitivity](../outputs/stage4/stage4b_sensitivity.csv)

### Verified optimization and file integrity

**27/27 unique allocations met the 1% MIP-gap target.** The final status counts were 2 Gap certified via capacity bound, 5 Gap certified via refinement, 20 Gap target met. 13 scenarios triggered a 120-second unrestricted solve after the 60-second attempt. Five accepted allocations use restricted-site incumbents and their original joint solver bounds. Two further restricted-site incumbents use the tighter unrestricted `KQ` bound. Every feasible biomass solution sums to at most `KQ` tonnes, and the cost penalty is nonnegative. The corresponding raw solver gaps remain in the audit. The seven-hub Model 1b plan finished with a **0.22%** gap, compared with 8.50% in the prior run. The feasible Oracle fire-day counts equaled their certified integer upper bounds in **4/4** cases. The 31 printed rows include four repeats of the reference allocations. The structured solver audit records joint attempts, refinement candidates and bounds. [Stage 4B solver audit](../outputs/stage4/stage4b_hubs_summary.json)

Budget, mass balance, hub capacity, assignment fractions and export reconciliation passed. SHA-256 verification matched **140 protected files**, covering the Stage 1–4A scientific files and the Stage 4B GraphML cache. The rerun loaded that GraphML directly from disk and made zero GEE or Overpass requests. [Five-hub assignments](../outputs/stage4/stage4b_k5_assignments.csv) · [Five-hub site loads](../outputs/stage4/stage4b_k5_opened_hubs.csv) · [Catchment figure](../outputs/stage4/fig4b_briquette_hubs_map.png) · [Interactive map](../outputs/stage4/stage4b_hubs_interactive.html)

### Interpretation and deployment limitations

- **Exposure upper bound.** Intercepted exposure is the share of observed fire-days in selected cells and is an upper bound under this accounting. Under a uniform treatment-effectiveness assumption, modeled reduction is `η × % intercepted`. The pipeline does not estimate `η` or identify a causal intervention effect.
- **Pine and biomass.** The 1,000–1,800 m tree-dominated belt is an elevation proxy for chir pine and can include broadleaf oak. The 0.40, 0.60 and 0.80 pine fractions test supply sensitivity to this uncertainty. Actual species composition and recoverable biomass require field data.
- **Costs and roads.** Clearing and haul costs are in normalized proxy units. The parameters have no calibration to audited local contractor invoices. The separate 0.79 km median snap offset is excluded from network haul. Route estimates use an undirected, mapped OSM drive graph and do not certify truck clearance, seasonal passability or last-mile access.
- **Operational scope.** Modeled capacities, allowed arcs and candidate-site spacing define scenario feasibility. The results do not establish land availability, plant economics or permit status.
