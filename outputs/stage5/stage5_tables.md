### Table 1 — Held-out 2024–2026 model family comparison

Capture is observed peak fire-days in the top ranked share of each domain, divided by its observed peak fire-days.

| Domain (cells / peak fire-days) | Family | Features | Spearman ρ | ROC-AUC | Top 10% capture | Top 20% capture |
| --- | --- | --- | --- | --- | --- | --- |
| Tree-Dominated Land (10,015 / 4,841) | HistGradientBoosting-Poisson (locked) | 1b · Biophysical | 0.2844 | 0.6621 | 17.74% | 32.58% |
| Tree-Dominated Land (10,015 / 4,841) | HistGradientBoosting-Poisson (locked) | 2 · Full | 0.2841 | 0.6612 | 18.63% | 32.99% |
| Tree-Dominated Land (10,015 / 4,841) | Poisson GLM | 1b · Biophysical | 0.2781 | 0.6586 | 18.16% | 32.16% |
| Tree-Dominated Land (10,015 / 4,841) | Poisson GLM | 2 · Full | 0.2888 | 0.6641 | 18.49% | 33.67% |
| Tree-Dominated Land (10,015 / 4,841) | Random Forest | 1b · Biophysical | 0.2922 | 0.6666 | 18.05% | 33.36% |
| Tree-Dominated Land (10,015 / 4,841) | Random Forest | 2 · Full | 0.2918 | 0.6660 | 18.36% | 33.15% |
| Accessible Pine (3,967 / 1,581) | HistGradientBoosting-Poisson (locked) | 1b · Biophysical | 0.2334 | 0.6392 | 15.56% | 31.12% |
| Accessible Pine (3,967 / 1,581) | HistGradientBoosting-Poisson (locked) | 2 · Full | 0.2413 | 0.6446 | 17.46% | 32.45% |
| Accessible Pine (3,967 / 1,581) | Poisson GLM | 1b · Biophysical | 0.2352 | 0.6403 | 15.62% | 31.18% |
| Accessible Pine (3,967 / 1,581) | Poisson GLM | 2 · Full | 0.2483 | 0.6479 | 16.64% | 32.26% |
| Accessible Pine (3,967 / 1,581) | Random Forest | 1b · Biophysical | 0.2385 | 0.6426 | 16.32% | 32.07% |
| Accessible Pine (3,967 / 1,581) | Random Forest | 2 · Full | 0.2446 | 0.6467 | 17.65% | 32.45% |

### Table 2 — Paired spatial block-bootstrap intervals

1,000 draws of whole 10 km × 10 km tiles. The allocation interval uses fixed plans and the sum of intercepted fire-day differences.

| Domain (cells / tiles) | Paired contrast | Measure | Point | 95% percentile CI |
| --- | --- | --- | --- | --- |
| Tree-Dominated Land (10,015 / 48) | 1b − 1a (NDMI) | Δ Spearman ρ | +0.0042 | [-0.0008, +0.0091] |
| Tree-Dominated Land (10,015 / 48) | 1b − 1a (NDMI) | Δ ROC-AUC | +0.0024 | [-0.0006, +0.0054] |
| Accessible Pine (3,967 / 44) | Model 2 − Static Terrain | Δ Spearman ρ | +0.1282 | [+0.0962, +0.1630] |
| Accessible Pine (3,967 / 44) | Model 2 − Static Terrain | Δ ROC-AUC | +0.0792 | [+0.0602, +0.0991] |
| Accessible Pine (3,967 / 44) | Model 2 − Historical Fires | Δ Spearman ρ | +0.0579 | [+0.0286, +0.0885] |
| Accessible Pine (3,967 / 44) | Model 2 − Historical Fires | Δ ROC-AUC | +0.0449 | [+0.0285, +0.0621] |
| Accessible Pine (3,967 / 44) | 1b − 1a (NDMI) | Δ Spearman ρ | +0.0070 | [-0.0028, +0.0171] |
| Accessible Pine (3,967 / 44) | 1b − 1a (NDMI) | Δ ROC-AUC | +0.0039 | [-0.0022, +0.0101] |
| Accessible Pine (3,967 / 44) | K=5 Model 2 − B1 | Δ intercepted fire-days | +70 | [-21.1, +163.0] |

### Table 3 — Five-hub fragmentation and joint optimization

Observed shares use 1,581 Accessible Pine and 5,292 Almora core peak fire-days. Mean road kilometres are tonne-weighted.

| Allocation | λ multiplier | Hubs | Cells | Tonnes/yr | Mean road km | Rook patches | Singleton cells (%) | Max patch (cells) | Shared edges | Fire-days (% accessible / % core) | Status / gap |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Stage 4B B1 | 0 | 5 | 442 | 9,988.33 | 8.61 | 135 | 73 (16.52%) | 37 | 356 | 216 (13.66% / 4.08%) | Gap target met / 0.12% |
| Stage 4B Model 2 | 0 | 5 | 462 | 9,989.85 | 17.88 | 264 | 196 (42.42%) | 42 | 215 | 286 (18.09% / 5.40%) | Gap certified via refinement / 0.42% |
| Joint Model 2 | 0.15 | 5 | 468 | 9,963.27 | 17.10 | 171 | 100 (21.37%) | 66 | 361 | 281 (17.77% / 5.31%) | Certified ≤1% / 0.83% |
| Joint Model 2 | 0.3 | 5 | 483 | 9,999.26 | 15.89 | 89 | 36 (7.45%) | 85 | 529 | 293 (18.53% / 5.54%) | Certified ≤1% / 0.41% |
