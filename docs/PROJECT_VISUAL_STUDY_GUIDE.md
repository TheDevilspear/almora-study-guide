# Almora wildfire study guide

From reading a satellite pixel to defending a clearing and briquette-hub plan. Includes visual examples, evidence grades and viva answers.

## 1 · Project overview

Final DTU B.Tech report (PDF) (project workspace)

Where could collecting fallen pine needles intercept the most historical wildfire exposure, and which of those places can a crew actually reach? The Almora grid covers **3,147 km² of nominal core-cell area**. The project uses a single district as a practical planning unit and a comparison site for the earlier Almora supply-chain studies.

### A three-tier explanation for Uttarakhand

- Tier 1 · Ignition. A Uttarakhand fire officer estimated that more than 90% of fires were human-caused, including burning to encourage fresh fodder. Agricultural clearing and escaped or careless fire use are plausible sources. The estimate is an expert account and the Almora satellite record does not identify perpetrators or separate every ignition cause. Neither a timber-mafia theory nor a lightning-only explanation is established by these data. [Uttarakhand fire nodal officer interview](https://indianexpress.com/article/india/over-90-per-cent-of-forest-fires-are-man-made-uttarakhand-wildfire-5201763/) · [MoEFCC and World Bank, forest fire management and officer survey](https://documents1.worldbank.org/curated/en/333281529301442991/pdf/127284-Forest-Fire-Prevention-Management-8Oct2018.pdf) · [Singh et al., chir pine, climate and fire in Uttarakhand](https://doi.org/10.1007/s42965-023-00306-9)
- Tier 2 · Spread. Dry chir-pine litter, called pirul, can carry surface fire. A published statewide supply estimate is about 1.67 million tonnes/year. Dry pre-monsoon conditions and winter rainfall deficits can increase flammability, while steep terrain and gaps in frontline staffing, equipment and local Van Panchayat coordination can complicate response. [Halba and Arora, Almora gasification supply chain (online 2024, issue 2025)](https://doi.org/10.1007/s11356-024-33592-4) · [Singh et al., chir pine, climate and fire in Uttarakhand](https://doi.org/10.1007/s42965-023-00306-9) · [Uttarakhand CAMPA, forest fire management](https://ukcampa.org.in/forest-fire-management) · [MoEFCC and World Bank, forest fire management and officer survey](https://documents1.worldbank.org/curated/en/333281529301442991/pdf/127284-Forest-Fire-Prevention-Management-8Oct2018.pdf)
- Tier 3 · Possible feedback into spread. IIRS reported 81.8% low and 16.4% moderate-low severity by mapped burned area in its Pauri Garhwal assessment, consistent with surface fires. Repeated burning can disadvantage fire-sensitive banj oak (Quercus leucotrichophora) and favor fire-tolerant chir pine (Pinus roxburghii), replenishing needle fuel. This feedback is an ecological interpretation, beyond what the severity map alone can establish. [IIRS, Uttarakhand fire activity and Pauri burn-severity assessment](https://science.iirs.gov.in/?iirs_pdf=1&post_id=2146) · [Singh et al., chir pine, climate and fire in Uttarakhand](https://doi.org/10.1007/s42965-023-00306-9) · [When Plantations Stop Looking Like Plantations, Uttarakhand fire and forest use](https://doi.org/10.1080/24694452.2026.2688348)

Early needle-to-electricity deployment stalled. Contemporary reporting identified six installations against 58 anticipated by UREDA. The Forest Department later announced an expansion from 12 to 19 briquette/pellet units. A court record documents collection involving self-help groups, and reporting quotes approximately 3,830 tonnes collected statewide in 2024, below 0.3% of the published annual needle estimate. The unit figures describe an announced expansion, and the collection figure refers to the statewide program. Targeting accessible, exposed places therefore matters even at policy scale. [UREDA, pine-needle and biomass policy presentation](https://cdnbbsr.s3waas.gov.in/s373f490f3f868edbcd80b5d3f7cedc403/uploads/2025/01/20250128670779974.pdf) · [Ground Report, contemporary reporting on UREDA pilot deployment](https://www.groundreport.in/top-story/questions-over-uttarakhands-pine-needle-policy-4579370/) · [Supreme Court order recording SHG collection and briquette/pellet activity](https://api.sci.gov.in/supremecourt/2017/6141/6141_2017_3_106_53250_Order_15-May-2024.pdf) · [Jagran, Forest Department collection and division figures](https://www.jagran.com/uttarakhand/dehradun-city-uttarakhand-pirul-green-economy-forest-safety-income-40188625.html) · [Halba and Arora, Almora gasification supply chain (online 2024, issue 2025)](https://doi.org/10.1007/s11356-024-33592-4) · [Garhwal Post announcement](https://garhwalpost.in/forest-dept-to-establish-7-new-pirul-briquette-units-for-prevention-of-forest-fires/)

| Literature area | What it contributes | What this project adds |
| --- | --- | --- |
| Himalayan fire ecology and satellite monitoring | Singh links pine, season and fire incidence. IIRS maps detections and severity. [Singh et al., chir pine, climate and fire in Uttarakhand](https://doi.org/10.1007/s42965-023-00306-9) · [IIRS, Uttarakhand fire activity and Pauri burn-severity assessment](https://science.iirs.gov.in/?iirs_pdf=1&post_id=2146) | Turns exposure patterns into explicit clearing and hub decisions. |
| IIT Roorkee Almora pine supply chains | Gasifier studies use collection windows, worker productivity and GIS siting. The conference study uses Maptitude and reports straight-line collection distances of 2.9–7.7 km and 125 kg per collector-day. The journal study reports a 100-day collection window. Our locked yield formula is 25 ha × 1.62 tonnes/ha/year × WorldCover tree fraction × pine fraction. [Gawande, Halba and Arora, Almora decentralized electricity supply chain (2023)](https://doi.org/10.1016/B978-0-443-15274-0.50538-2) · [Halba and Arora, Almora gasification supply chain (online 2024, issue 2025)](https://doi.org/10.1007/s11356-024-33592-4) | Adds held-out fire evaluation, slope and road access constraints, and risk-aware prioritization. The literature serves as a benchmark for problem design. |
| Fuel-break mixed-integer optimization | US work optimizes fuel treatment inside fuel-break networks. Canadian work considers connectivity, failure and habitat. [Nguyen et al., fuel treatments within a fuel-break network (2024)](https://doi.org/10.1371/journal.pone.0313591) · [Yemshanov et al., Canadian fuel-break network planning (2026)](https://doi.org/10.1371/journal.pcsy.0000117) | Adapts spatial optimization to Almora needle clearing and road-linked briquette hubs. |

Almora has reported briquetting activity, a coherent mid-Himalayan planning belt of 1,000–1,800 m, and a manageable district footprint without extensive alpine icefields. The district is a starting point for testing a method locally. [Jagran, Forest Department collection and division figures](https://www.jagran.com/uttarakhand/dehradun-city-uttarakhand-pirul-green-economy-forest-safety-income-40188625.html) · [Gawande, Halba and Arora, Almora decentralized electricity supply chain (2023)](https://doi.org/10.1016/B978-0-443-15274-0.50538-2) · [Halba and Arora, Almora gasification supply chain (online 2024, issue 2025)](https://doi.org/10.1007/s11356-024-33592-4)

## 2 · Understanding the dataset from scratch

Start with a CSV you already know. A row describes something, columns describe its attributes, and an ID lets you match it to another table. GIS, short for geographic information systems, adds a way to show **where** that thing is. The geometry says where to draw it. A coordinate reference system, or CRS, says how to interpret those coordinates.

### What geospatial data looks like

**Layer sketch.** Raster pixels show values at regular positions. Vector points, lines and polygons show locations and shapes. The analysis grid is where the project combines them.

| Data structure | What it could look like in a file | What you would see on a map |
| --- | --- | --- |
| Vector point | A longitude and latitude pair, plus attributes such as a date and confidence. | A dot. An active-fire detector's dot locates a detection, with uncertainty around the actual fire. |
| Vector line | An ordered sequence of coordinate pairs, with road attributes alongside it. | A road drawn as connected segments. A GIS can measure distances to the line. |
| Vector polygon | A closed sequence of vertices, with attributes such as a district name or cell ID. | A district outline or a filled square. The polygon has an area you can intersect with another shape. |
| Raster | A rectangular array of pixels with a map origin, pixel size and CRS. Each band supplies a separate value at a pixel. | An aerial image, a green-to-brown vegetation layer, or a color scale for elevation. Pixels may contain numbers or category codes. |
| Road graph | A table of nodes and a table of edges connecting node IDs, with lengths or other weights. | A network of junctions and traversable links. Routes follow connectivity even when points look close on the map. |

> **A familiar CSV can already be spatial** — A CSV with longitude and latitude can be drawn as points once the software knows those columns and their CRS. A cell-center pair marks the middle of a square. Its GeoPackage record stores the actual footprint, which is what you need for an area calculation or a point-in-cell join.

Here is a small GeoJSON feature. This point uses the real center of the example cell below. Its geometry stores longitude first and latitude second. Its properties carry the same ID you would look up in a CSV.

```json
{
  "type": "Feature",
  "geometry": {
    "type": "Point",
    "coordinates": [
      79.790834,
      29.461715
    ]
  },
  "properties": {
    "cell_id": "ALM_00171"
  }
}
```

### Which inputs Almora used

| Source | What the input looked like | What the pipeline kept |
| --- | --- | --- |
| FAO district boundary | A polygon from Earth Engine collection FAO/GAUL/2025/level2, cached locally as GeoJSON. | The Almora outline used for clipping and for deciding how much of each grid cell is in the district. |
| NASA FIRMS VIIRS | Records from Suomi NPP and NOAA-20. The original workflow accepted downloaded archives, Shapefiles and CSVs with location, acquisition date, confidence and fire attributes. | Cleaned points and then per-cell counts. A satellite detection is not a surveyed ignition point or a burnt-area polygon. |
| Sentinel-2 and Cloud Score+ | Earth Engine image collections. A date has spectral bands and a linked cloud-score band, rather than one row per pixel in a downloaded CSV. | Screened optical pixels, NDVI and NDMI indices, and period composites. The analysis used tiled per-cell values from Earth Engine. |
| Dynamic World | An Earth Engine raster collection of land-cover probabilities, including tree, crop, built-up and shrub classes. | Historical mean probability for each retained class, summarized by cell. |
| ESA WorldCover 2021 | A categorical raster. Each mapped pixel has a land-cover class. | The proportion of pixels classified as tree cover within the cell. This is a different quantity from Dynamic World tree confidence. |
| SRTM terrain | An elevation raster with heights at regular positions. | Elevation, slope and the share of pixels facing south. Aspect is summarized by a pixel mask, which avoids averaging compass angles across north. |
| OpenStreetMap | Mapped drivable roads and tracks stored as vector lines. A separate OSMnx GraphML cache stores node and edge connectivity for routes. | Nearest-road and road-or-track distances at Stage 1. Stage 4B uses shortest paths along connected road edges for haul. |

- [Cached district outline (GeoJSON)](../outputs/stage1/cache/almora_boundary.geojson)
- [Cached drivable road lines (GeoPackage)](../outputs/stage1/cache/osm_drive_edges.gpkg)
- [Cached drivable road network (GraphML)](../outputs/stage4/cache/almora_drive_network.graphml)
- [Stage 1 audit and source history](stage1_audit_and_decisions.md)

### How the pipeline turned layers into rows

| Transformation | A CSV analogy | What it did here |
| --- | --- | --- |
| Set the CRS and reproject | Convert all measurements to a common unit first. | GPS longitude and latitude in WGS 84 are degrees. The working grid uses UTM zone 44N in meters, so a 500 m square and road distances have a common metric scale. Reprojection changes coordinate values while preserving the represented place. |
| Clip and draw a common grid | Filter records to the study area, then define the unit of a row. | The full district grid keeps 13,013 squares with positive district overlap. A cell is marked core when at least half of it lies in Almora. The core group contains 12,588 cells. Grid polygons are full squares, with inside_frac recording the district overlap. |
| Composite and summarize rasters by zone | Group by cell_id and compute summaries. | The pipeline removes unsuitable optical pixels, computes indices and makes period composites. Across pixels in each square it calculates summaries such as mean NDMI and tree-cover fraction. This step is called zonal statistics. Finer pixels become compact cell-level attributes. |
| Spatially join detections to polygons | Look up a key by testing location before you merge. | After filtering dates, fire type and confidence and clipping to the district, the pipeline asks which grid square intersects each point. It assigns a point once even when it touches a grid edge. Counting unique dates per cell yields fire-days, so multiple detections in a cell on one date count as one cell-day. |
| Measure access and build masks | Add derived columns and Boolean filters. | The nearest-road join measures from cell centers to the buffered mapped lines in meters. Forest, pine-belt and accessible-pine masks then apply vegetation, elevation, road and slope rules. Reported district network length uses clipped undirected geometry. Hub haul is a different calculation that follows road links. |
| Write a table and a map-ready copy | Export the same keyed records in two useful formats. | The CSV holds attributes and center coordinates for modeling. The GeoPackage stores the square polygons and attributes for spatial work. Both use cell_id. Stage 2 can train on the tabular features and join its scores back to the polygons for maps. |

### Follow one real cell: ALM_00171

This accessible-pine cell has recorded peak fire-days in both periods. It is an example of how the files connect. The display rounds coordinates or measurements only where indicated.

```csv
cell_id,utm_x,utm_y,road_dist_m,peak_fire_days_19_23,peak_fire_days_24_26
ALM_00171,382750.0,3259750.0,169.0,1.0,1.0
```

| Read this as | Saved values for the same cell |
| --- | --- |
| Center as GPS coordinates | 79.790834 longitude, 29.461715 latitude (degrees) |
| Area on the map | EPSG:32644 polygon bounds x = 382500 to 383000 m and y = 3259500 to 3260000 m, read from the saved GeoPackage geometry |
| District overlap | inside_frac = 1.0; is_core_cell = True |
| Raster summaries | elev_m = 1772.8 m, slope_deg = 27.7°, wc_tree_pct = 99.4% as a fraction formatted as a percentage |
| Operational access | road_dist_m = 169.0 m; is_acc_pine_primary = True |
| Modeling time split | Observed peak fire-days: 1 in 2019–2023 and 1 in 2024–2026. Later outcomes are held back for evaluation. |

> **One row can hold columns with different roles** — The master CSV retains both periods for analysis and auditing. The frozen prediction uses eligible historical inputs. Columns named p24_26 or ending 24_26 pertain to the later period. Their presence in the file does not make them training inputs.

### Open the files and try the workflow

- Open the [master CSV](../outputs/stage1/almora_500m_master.csv) and find ALM_00171. Look at the center coordinates and the fire-day totals.
- Open the [grid GeoPackage](../outputs/stage1/almora_500m_grid.gpkg) in a GIS viewer. Find ALM_00171 in the attribute table and select it. The same row now highlights a square on a map.
- Add the [district GeoJSON](../outputs/stage1/cache/almora_boundary.geojson) and [drivable road layer](../outputs/stage1/cache/osm_drive_edges.gpkg). Notice that a district is a filled shape and roads are lines. Use the [Stage 1 browser map](../outputs/stage1/stage1_visual_verification.html) for the prepared overview.

## 3 · Glossary from scratch

| Term | Plain-English explanation |
| --- | --- |
| Raster and vector | A raster is a grid of values, like elevation in adjacent pixels. A vector stores locations as points, lines or polygons, like VIIRS hotspots, road lines and Almora’s district boundary. |
| Resolution | Resolution describes the footprint or spacing of a reading. Native optical bands and land-cover layers can be about 10 m, terrain here is about 30 m, VIIRS fire pixels are nominally 375 m, and the analysis pools them into 500 m cells. [NASA, VIIRS active-fire product guide](https://www.earthdata.nasa.gov/s3fs-public/2024-07/VIIRS_C2_AF-375m_User_Guide_1.0.pdf) · [Brown et al., Dynamic World class probabilities](https://doi.org/10.1038/s41597-022-01307-4) · [ESA, WorldCover product and epochs](https://esa-worldcover.org/en/data-access) |
| Shapefile, GeoPackage, CSV | A .shp file stores shapes and needs companion files to carry the complete dataset. A .gpkg stores geometry and attributes together, while a .csv is a plain table useful for scores and summaries. |
| CRS, or coordinate reference system | EPSG:4326 describes longitude and latitude in degrees. The project grid uses EPSG:32644, UTM Zone 44N, so cell sides, buffers and local distances can be measured in meters. |
| Google Earth Engine, NASA FIRMS and VIIRS | Earth Engine prepares imagery and terrain layers. FIRMS publishes thermal-anomaly detections from sensors such as VIIRS on Suomi NPP and NOAA-20. The locked design uses those two platforms consistently and excludes NOAA-21 as an additional platform with a different record. 2018 had fewer pre-fire Sentinel-2 scenes. [NASA, VIIRS active-fire product guide](https://www.earthdata.nasa.gov/s3fs-public/2024-07/VIIRS_C2_AF-375m_User_Guide_1.0.pdf) |
| Fire-day | A fire-day is one cell and calendar date with at least one cleaned detection. It avoids counting multiple sightings of the same cell on a day as separate days. In the full held-out window this reduced the core count by 23.05%. It does not identify individual ignition events. |
| OpenStreetMap, OSMnx and road circuity | OpenStreetMap provides community-mapped roads and OSMnx turns them into a network that supports route calculations. Along eligible cell–hub pairs in the locked summary, the median road distance was 2.35× straight-line distance. |
| NDVI and NDMI | NDVI uses red and near-infrared reflectance to indicate greenness. NDMI uses near- and shortwave-infrared reflectance to indicate moisture-related reflectance. The winter Almora NDMI can also reflect the amount and continuity of vegetation. |
| Percent south-facing | Count the fraction of terrain pixels pointing into the south-facing range inside each cell. Directly averaging compass degrees can turn north-facing 350° and 10° into an apparent 180° south-facing direction. |
| Dynamic World and WorldCover | Dynamic World uses a softmax that distributes confidence over land-cover classes, and the project averages tree probabilities over dates and pixels. The Almora maximum was 0.7276, an observed ceiling of the processed feature. WorldCover tree fraction counts classified tree pixels inside the cell. [Brown et al., Dynamic World class probabilities](https://doi.org/10.1038/s41597-022-01307-4) · [ESA, WorldCover product and epochs](https://esa-worldcover.org/en/data-access) |
| Multicollinearity and VIF | Predictors are collinear when they carry much of the same information. Variance inflation factor measures how redundant a predictor is in a linear predictor set. Winter NDMI had VIF 10.23. |
| Confounding | A third factor can help explain a pattern between two measured variables. In Almora, settlement, slope and vegetation can all shape the apparent road-distance relationship. |
| Spearman ρ | Spearman correlation asks whether two variables tend to rank cells in the same order. It can show that higher scores go with more fire-days without requiring a straight-line relationship. |
| ROC-AUC | AUC is the chance that a randomly chosen fire-positive cell ranks above a randomly chosen negative cell, giving tied scores half credit. Class prevalence does not enter that definition, although performance can change if the classes’ characteristics change. |
| Spatial block CV and random folds | Cross-validation holds out part of the training data to test a model. With 5 spatial folds, whole tiles are separated so nearby cells cannot routinely act as near-copies in training and validation. Random folds serve as a leakage diagnostic. |
| SHAP and ablation | SHAP divides an existing prediction among features relative to a reference. Ablation rebuilds the model without a feature to test whether it adds predictive value. Correlated predictors can share or substitute for information. |
| Oracle ceiling | The Oracle sees the held-out outcomes and chooses the best set under the same constraints. Its capture measures hindsight headroom. |
| Greedy Top-K and MILP | Greedy takes the highest-ranked cells first. A mixed-integer linear program chooses cells jointly. The binary knapsack chooses clear or skip, u_ik rewards selected cells sharing a grid edge, y_j opens a hub, and z_ij routes a fraction of a selected cell’s supply to a hub. |
| Jaccard overlap | Divide the number of cells both plans select by the number selected in either plan. A small value means crews would visit largely different sites. |
| Minimum-cost tie-breaking | Once a hub plan nearly fills capacity, several plans can have similar benefit. A small clearing-and-haul penalty favors cheaper plans. The weighted objective can also reorder very close primary scores. |

## 4 · Follow the pipeline and the exposure ceilings

- **Stage 1 · Build a common map** Earth Engine + FIRMS + OpenStreetMap · 12,588 core cells · 0% of core cells with missing or nonfinite inputs
- **Stage 2 · Test and rank** Confounder checks · 5 spatial validation folds · SHAP · Freeze r_hat scores for 12,588 core cells
- **Stage 3 · Turn scores into policy zones** 4 pine policy zones · equal-area greedy comparison · 3,967 Accessible Pine cells
- **Stage 4 · Choose feasible actions** Budgeted clearing and shared-edge patches · Road-linked hub and capacity plans · 27/27 allocations within the gap target

> **Leakage firewall** — Train and select with 2019–2023 inputs and labels. Freeze scores, rules and feasible non-Oracle allocations before reading 2024–2026 outcomes for evaluation. The Oracle uses held-out outcomes to establish a hindsight ceiling.

- All core — 100.00% of 5,292 core peak fire-days
- Tree-Dominated Land — 91.48% of 5,292 core peak fire-days
- Tree-Dominated Pine belt — 66.01% of 5,292 core peak fire-days
- Top 20% of Tree-Dominated Land — 30.18% of 5,292 core peak fire-days
- Top 20% of Tree-Dominated Pine — 22.64% of 5,292 core peak fire-days
- All Accessible Pine — 29.88% of 5,292 core peak fire-days
- Stage 4A · 20% contiguous plan — 9.07% of 5,292 core peak fire-days
- Stage 4B · 7 regional hubs — 7.41% of 5,292 core peak fire-days
- Stage 4B · 5 regional hubs — 5.40% of 5,292 core peak fire-days
- Joint Model 2 · 5 hubs (λ 0.30) — 5.54% of 5,292 core peak fire-days
- Stage 4B · micro-units (7 × 90 t/yr) — 0.45% of 5,292 core peak fire-days

These bars share the same denominator. They include overlapping land masks, ranked groups and separate budgeted plans. In the high-risk pine group, **82.4%** of observed fire-days were in inaccessible Zone 2. The contiguous bar uses the highest observed capture among the locked positive-λ runs at that budget, λ multiplier 0.3.

> **Exposure intercepted is an upper bound** — With an assumed uniform treatment effectiveness η, modeled fire reduction = η × % intercepted. This project does not estimate η.

## 5 · Six times the evidence changed the plan

| Initial idea | Doubt caught | What the data established |
| --- | --- | --- |
| Start at 2018 | Coverage and per-platform detections differ. | Pre-fire Sentinel-2 counts were 16 versus 36 per year from 2019. The audit logged 1,095 NOAA-20 and 1,597 S-NPP detections in 2018, a 31% lower count for NOAA-20. Counts show a detection imbalance and do not establish a day-by-day coverage deficit. [Stage 1 audit, sections 1 and 3](stage1_audit_and_decisions.md) |
| Classify low tree probability as non-forest. | Averaged softmax probabilities compress the upper tail. | The observed maximum was 0.7276. Tree-Dominated Land represents 79.6% of core cells and Dense-Canopy Forest 42.7%. They answer different questions. |
| Treat the early optical window as entirely fire-free. | Some FIRMS detections overlap the imagery window. | 12.1% of the audit detections fell in literal day-of-year 15–74. We use Mar 16–Jun 15 inclusive for peak outcomes. In held-out Tree-Dominated Land the rank diagnostic shifts by season. Post-Monsoon: south-facing 0.679, NDMI 0.619, tree probability 0.617, slope 0.540; Winter / Early-Spring: south-facing 0.604, NDMI 0.493, tree probability 0.519, slope 0.500; Peak Pre-Monsoon: south-facing 0.526, NDMI 0.626, tree probability 0.615, slope 0.587. [Stage 1 audit, sections 1 and 3](stage1_audit_and_decisions.md) |
| Read the road-distance paradox as a road effect. | Road distance travels with settlement, terrain and fuel. | All 9 tested access cutoffs stay below the district’s average normalized fire density. Road distance versus built probability had ρ -0.528. Built probability ranks first by mean absolute SHAP in Model 1b, while road distance ranks last by permutation drop (0.0025). |
| Promote NDMI because importance looked high. | A correlated feature can look important inside the fitted model. | Winter NDMI had VIF 10.23. Adding it increased held-out rank correlation by only +0.0042 on Tree-Dominated Land. This supports a vegetation signal with limited independent gain. |
| Expect an optimized objective to beat Greedy on future fire-days. | The solver optimizes predicted scores. Capacity can also leave room for excess haul. | Unclustered MILP minus Greedy held-out fire-days by budget were 5%: +6, 10%: +9, 15%: +9, 20%: -21. Larger contiguity weights cut patch counts by 64%–84%. Median road circuity was 2.35×, the micro cap was 7 × 90 t/yr, and revised B1 mean hauls ranged 7.9–9.9 km in the main scenarios. Across regional caps Model 2 selected 32%–57% more observed fire-days than B1. |

| Regional hub cap | Model 2 vs B1 exposure lift | B1 mean road km | Model 2 mean road km |
| --- | --- | --- | --- |
| 3 | 57.3% | 7.97 | 22.22 |
| 5 | 32.4% | 8.61 | 17.88 |
| 7 | 37.5% | 9.93 | 14.93 |

## 6 · Forecast benchmarks and uncertainty

Stage 2C compared frozen gradient boosting with Poisson GLM and random forest. Model 1b uses biophysical predictors. Model 2 adds earlier fire history. The comparison scores each model on the same 2024–2026 holdout within each domain. Stage 2B scores used for operational decisions stayed locked.

Historical validation used 5 folds of 10 km × 10 km tiles grouped by tile_id. The history branch predicts annualized 2021–2023 labels from 2019–2020 fire history. Historical optical and land-cover composites overlap some historical label years, so historical cross-validation of those covariates is retrospective. The later holdout remains separate.

### Tree-Dominated Land

Capture is the share of 4,841 observed peak fire-days in the highest-ranked cells among 10,015 cells. Spearman ρ measures agreement in rank order. ROC-AUC measures how well scores rank cells with an observed fire-day above cells with none.

| Family | Predictors | Spearman ρ | ROC-AUC | Top 10% capture | Top 20% capture |
| --- | --- | --- | --- | --- | --- |
| Gradient boosting (locked) | 1b · Biophysical | 0.2844 | 0.6621 | 17.74% | 32.58% |
| Gradient boosting (locked) | 2 · Full | 0.2841 | 0.6612 | 18.63% | 32.99% |
| Poisson GLM | 1b · Biophysical | 0.2781 | 0.6586 | 18.16% | 32.16% |
| Poisson GLM | 2 · Full | 0.2888 | 0.6641 | 18.49% | 33.67% |
| Random Forest | 1b · Biophysical | 0.2922 | 0.6666 | 18.05% | 33.36% |
| Random Forest | 2 · Full | 0.2918 | 0.6660 | 18.36% | 33.15% |

### Accessible Pine

Capture is the share of 1,581 observed peak fire-days in the highest-ranked cells among 3,967 cells. Spearman ρ measures agreement in rank order. ROC-AUC measures how well scores rank cells with an observed fire-day above cells with none.

| Family | Predictors | Spearman ρ | ROC-AUC | Top 10% capture | Top 20% capture |
| --- | --- | --- | --- | --- | --- |
| Gradient boosting (locked) | 1b · Biophysical | 0.2334 | 0.6392 | 15.56% | 31.12% |
| Gradient boosting (locked) | 2 · Full | 0.2413 | 0.6446 | 17.46% | 32.45% |
| Poisson GLM | 1b · Biophysical | 0.2352 | 0.6403 | 15.62% | 31.18% |
| Poisson GLM | 2 · Full | 0.2483 | 0.6479 | 16.64% | 32.26% |
| Random Forest | 1b · Biophysical | 0.2385 | 0.6426 | 16.32% | 32.07% |
| Random Forest | 2 · Full | 0.2446 | 0.6467 | 17.65% | 32.45% |

On Accessible Pine the highest ROC-AUC point estimate is 0.6479 for Poisson GLM (2 · Full). The locked full model records 0.6446 and captures 32.45% of observed fire-days in its top fifth of cells.

> **How to read the benchmark** — The best row depends on the metric and the planning domain. These scores compare predictive ranking. Small point differences between families have no paired uncertainty intervals in this benchmark, and the comparisons leave the adopted risk score fixed.

### Paired spatial uncertainty

The bootstrap draws whole tiles with replacement 1,000 times using seed 42. Both predictions in a pair face the same draw, preserving the dependence among cells in one tile and the shared conditions for each comparison. The resulting 95% percentile intervals are unadjusted and conditional on the fitted models. The procedure does not retrain models and does not measure uncertainty in a new district.

| Domain (tiles) | Contrast | Metric | Difference | 95% interval |
| --- | --- | --- | --- | --- |
| Tree-Dominated Land (48) | 1b − 1a (NDMI) | Δ Spearman ρ | +0.0042 | [-0.0008, +0.0091] |
| Tree-Dominated Land (48) | 1b − 1a (NDMI) | Δ ROC-AUC | +0.0024 | [-0.0006, +0.0054] |
| Accessible Pine (44) | Model 2 − Static Terrain | Δ Spearman ρ | +0.1282 | [+0.0962, +0.1630] |
| Accessible Pine (44) | Model 2 − Static Terrain | Δ ROC-AUC | +0.0792 | [+0.0602, +0.0991] |
| Accessible Pine (44) | Model 2 − Historical Fires | Δ Spearman ρ | +0.0579 | [+0.0286, +0.0885] |
| Accessible Pine (44) | Model 2 − Historical Fires | Δ ROC-AUC | +0.0449 | [+0.0285, +0.0621] |
| Accessible Pine (44) | 1b − 1a (NDMI) | Δ Spearman ρ | +0.0070 | [-0.0028, +0.0171] |
| Accessible Pine (44) | 1b − 1a (NDMI) | Δ ROC-AUC | +0.0039 | [-0.0022, +0.0101] |

On Accessible Pine, the intervals for Model 2 versus Static Terrain and Historical Fires are positive for both ranking metrics. Every paired NDMI ablation interval includes zero. The latter result means the benchmark cannot clearly separate the incremental NDMI gain from zero, even though fitted feature-importance scores show model dependence on NDMI. [Locked Stage 5 benchmark and spatial bootstrap](../outputs/stage5/stage5_upgrades_summary.json)

## 7 · Joint hub planning, contiguity, and case studies

Stage 4C tests whether crews could work in larger groups of adjoining cells while routing biomass to 5 regional hubs. All plans use the same 15% budget cap and 2,000 tonnes/year capacity per hub. Rook neighbors share a cell edge. Joint Model 2 rewards shared edges among 4,886 eligible pairs so that clearing and routing are chosen together. The λ multiplier scales that reward relative to the mean candidate risk score.

### How the plans compare

| Plan | Cells | Rook patches | Singleton cells | Largest patch | Shared edges | Biomass (t/yr) | Mean road haul (km) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Stage 4B B1 | 442 | 135 | 73 (16.52%) | 37 | 356 | 9,988.33 | 8.61 |
| Stage 4B Model 2 | 462 | 264 | 196 (42.42%) | 42 | 215 | 9,989.85 | 17.88 |
| Joint Model 2 (λ multiplier 0.15) | 468 | 171 | 100 (21.37%) | 66 | 361 | 9,963.27 | 17.10 |
| Joint Model 2 (λ multiplier 0.30) | 483 | 89 | 36 (7.45%) | 85 | 529 | 9,999.26 | 15.89 |

| Plan | Intercepted fire-days | Accessible Pine share | Almora core share | Solver gap | Selected incumbent |
| --- | --- | --- | --- | --- | --- |
| Stage 4B B1 | 216 | 13.66% | 4.08% | 0.12% | Archived assignments |
| Stage 4B Model 2 | 286 | 18.09% | 5.40% | 0.42% | Archived assignments |
| Joint Model 2 (λ multiplier 0.15) | 281 | 17.77% | 5.31% | 0.83% | Fixed Stage 4B Model 2 hubs |
| Joint Model 2 (λ multiplier 0.30) | 293 | 18.53% | 5.54% | 0.41% | Joint |

Relative to Stage 4B Model 2, the λ multiplier 0.30 plan goes from 264 to 89 patches and from 17.88 to 15.89 km of mean road haul. Observed capture goes from 286 to 293 fire-days in these plans. The shares use 1,581 Accessible Pine and 5,292 core fire-days as their denominators. Capture describes historical exposure in selected cells. Actual fire reduction depends on treatment effectiveness.

> **How to read a solver gap** — The incumbent is the best feasible plan retained. An upper bound limits how high the modeled objective could be. At λ multiplier 0.15, the unrestricted solve hit its time limit. Refinement with the archived Model 2 hubs fixed produced a feasible plan with objective 119.016. Comparing it with the unrestricted bound of 120.002 certified a 0.83% gap. At λ multiplier 0.30, the unrestricted solve met the 1% target directly, with a 0.41% gap. These gaps describe optimization quality, while the held-out fire-days describe observed exposure.

### Uncertainty in the archived five-hub comparison

The archived Model 2 plan intercepted 286 fire-days and B1 intercepted 216, a difference of +70. Across 1,000 paired resamples of 44 Accessible Pine tile blocks, the 95% percentile interval was [-21.1, +163.0] fire-days. The interval includes zero. This comparison holds both allocations fixed and applies to the archived five-hub plans.

### Reading the northern and western case studies

The predicted counts sum the frozen Model 2 annual rates across the cells and multiply the sum by three to cover the 2024–2026 peak seasons. The observed counts sum actual distinct cell-days over the same seasons.

| Window | Cells | Observed fire-days | Expected fire-days | Focus group | Focus cells | Focus observed | Focus expected |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Northern | 120 | 171 | 110.87 | Top 20% of Tree-Dominated Land | 94 | 148 | 96.74 |
| Western | 106 | 73 | 48.45 | Rank below the top 40% of Tree-Dominated Land | 83 | 58 | 32.99 |

The northern example shows the ranking localizing a cluster despite underestimating its total. The western example illustrates scattered exposure in lower-ranked cells. Both windows were selected using observed outcomes as teaching examples. District-wide validation comes from the held-out evaluations across the full modeling domains.

## 8 · Figure-by-figure gallery

### Feature contributions in the wildfire ranking

[![Feature contributions in the wildfire ranking](../outputs/stage5/stage2b_shap_summary_300dpi.png)](../outputs/stage5/stage2b_shap_summary_300dpi.png)

- **What am I looking at?** Compare each feature’s bar length within a model. A longer bar means a greater average contribution magnitude on the log fire-day rate scale. The report redraws the frozen values at 300 DPI.
- **What does it show?** Model 1b’s largest mean absolute SHAP contribution was dw_built_prob (0.1964). NDMI’s independent ablation gain was +0.0042 in held-out Spearman ρ.
- **What is the limitation?** Magnitude does not report causal effect or even direction. Correlated features can substitute for one another.

### How much fire exposure does each ranking capture?

[![How much fire exposure does each ranking capture?](../outputs/stage3/fig1_greedy_capture_curves.png)](../outputs/stage3/fig1_greedy_capture_curves.png)

- **What am I looking at?** Pick a clearing share on the horizontal axis. Read upward to compare the strategies at an equal cell count.
- **What does it show?** At top 20%, Full ML selected 794 cells and captured 32.45% of accessible fire-days, versus 28.43% for biomass-only.
- **What is the limitation?** Equal area does not equalize clearing effort or road haul. The Oracle uses held-out outcomes.

### Predicted susceptibility beside observed peak fire-days

[![Predicted susceptibility beside observed peak fire-days](../outputs/stage3/fig2_predicted_vs_observed_map.png)](../outputs/stage3/fig2_predicted_vs_observed_map.png)

- **What am I looking at?** Read the score map, then the held-out fire map. Look for clusters that align and cells where they diverge.
- **What does it show?** On Accessible Pine, Full ML had AUC 0.645 across 3,967 cells and captured 513 of 1,581 fire-days in its top group.
- **What is the limitation?** Colors show ranking and observation at cell scale. Local agreement does not imply exact fire locations or calibrated year-by-year forecasts.

### Where high risk meets practical access

[![Where high risk meets practical access](../outputs/stage3/fig3_policy_zones_map.png)](../outputs/stage3/fig3_policy_zones_map.png)

- **What am I looking at?** Find the high-risk accessible and inaccessible colors. Compare valley access and more remote or steeper slopes.
- **What does it show?** Zone 1 has 303 cells and 211 held-out fire-days. Zone 2 has 1,142 cells and 987 fire-days.
- **What is the limitation?** The access rule is road ≤500 m, slope ≤30°. It is a scenario screen and actual field access can differ.

### Clearing baselines and the biomass–exposure trade-off

[![Clearing baselines and the biomass–exposure trade-off](../outputs/stage4/fig4a_baselines_and_pareto.png)](../outputs/stage4/fig4a_baselines_and_pareto.png)

- **What am I looking at?** Panel A compares the six methods with the Oracle across the Medium-cost budget caps. Panel B plots estimated biomass cleared in tonnes per year against held-out peak fire-days intercepted by B1, Model 2 and its contiguous variants.
- **What does it show?** At 20% budget, unclustered Model 2 captured 473 fire-days and ML Greedy captured 494. Each point in panel B describes a feasible plan on those two outcomes.
- **What is the limitation?** The plot uses normalized budget constraints and held-out exposure. Patch counts are reported in the contiguity tables.

### What contiguous clearing looks like on the map

[![What contiguous clearing looks like on the map](../outputs/stage4/fig4a_contiguity_and_diff_map.png)](../outputs/stage4/fig4a_contiguity_and_diff_map.png)

- **What am I looking at?** At the 20% cap, panel A contrasts B1-only (471 cells), Model 2-only (402) and common selections (379). Panel B contrasts unclustered Model 2-only (106), contiguous Model 2-only (110) and common selections (675).
- **What does it show?** Panel B uses λ multiplier 0.15. Rook patches change from 404 to 254, with 473 and 473 held-out fire-days, respectively.
- **What is the limitation?** The ceiling graphic uses the separate 0.3 run with highest observed capture among positive multipliers at this budget. A shared grid edge does not guarantee traversable ground.

### Clearing cells, roads and hub catchments

[![Clearing cells, roads and hub catchments](../outputs/stage4/fig4b_briquette_hubs_map.png)](../outputs/stage4/fig4b_briquette_hubs_map.png)

- **What am I looking at?** Locate the stars for opened hubs and follow each color to the cells assigned mainly to that hub. Compare B1 and Full ML.
- **What does it show?** At 5 hubs Full ML routes 9,989.85 t/yr and captures 286 fire-days. Its mean haul is 17.88 km, versus 8.61 km for B1.
- **What is the limitation?** The cell color shows the dominant hub even where tonnes split. The median 0.79 km centroid-to-road-node offset is outside the network haul.

### Report pipeline and validation boundary

[![Report pipeline and validation boundary](../outputs/stage5/fig_ch3_architecture.png)](../outputs/stage5/fig_ch3_architecture.png)

- **What am I looking at?** Read left to right from grid inputs to frozen ranking, policy access zones and feasible allocation.
- **What does it show?** The report tracks 12,588 core cells and 3,967 Accessible Pine cells through distinct data and decision stages.
- **What is the limitation?** The 2024–2026 outcomes sit on the evaluation side of the boundary. Historical spatial CV is a separate retrospective diagnostic.

### Report exposure ceilings

[![Report exposure ceilings](../outputs/stage5/fig_ch5_waterfall_ceilings.png)](../outputs/stage5/fig_ch5_waterfall_ceilings.png)

- **What am I looking at?** Read each bar against all held-out Almora core peak fire-days.
- **What does it show?** Accessible Pine contains 29.88% of that exposure before budget and hub constraints. The Stage 4B five-hub Model 2 plan reaches 5.40%.
- **What is the limitation?** Bars compare overlapping domains, risk ranks and separate plans. They do not describe the effect of a treatment.

### Northern hotspot and western ranking miss

[![Northern hotspot and western ranking miss](../outputs/stage5/fig_ch5_qualitative_cases.png)](../outputs/stage5/fig_ch5_qualitative_cases.png)

- **What am I looking at?** Compare the northern high-ranked corridor with a western window containing observed fire-days on lower-ranked cells.
- **What does it show?** The northern window contains 171 observed versus 110.87 predicted fire-days. The western window contains 73 observed versus 48.45 predicted.
- **What is the limitation?** The examples were selected after outcomes were available. Predicted totals sum the frozen annual rates over three peak seasons.

## 9 · Interactive satellite maps

Open the map in a separate tab and use the layer control and popups. Satellite backgrounds and map libraries can require internet access in the browser.

### Stage 1 · Grid verification

[Open interactive map](../outputs/stage1/stage1_visual_verification.html)

- Zoom to the district edge and compare the boundary with the square cells.
- Click a historical pine hotspot and read its cell ID and peak fire-day information.
- Follow a nearby valley and compare the location of the hotspot with its terrain and road access.

### Stage 3 · Policy overlay

[Open interactive map](../outputs/stage3/stage3_policy_overlay_map.html)

- Compare high-risk pine on the accessible and inaccessible sides of a valley.
- Click a cell and inspect its policy category, risk score and observed fire-days.
- Turn the overlay off and back on to distinguish satellite land cover from the modeled policy colors.

### Stage 4B · Regional hub allocation

[Open interactive map](../outputs/stage4/stage4b_hubs_interactive.html)

- Click a hub star and read routed tonnage, served cells, mean haul and dominant-catchment fire-days.
- Zoom to the colored cell blocks and use a tooltip to confirm the dominant hub and routed share.
- Toggle the inaccessible Zone 2 layer and compare its extent with the five-hub clearing catchments.

## 10 · Evidence grades and limitations

| Claim | Grade | Evidence and boundary |
| --- | --- | --- |
| Human ignition, dry litter and a pine–oak feedback | Moderately Substantiated / Qualified | Agency testimony and regional research support the mechanisms. The project does not identify Almora ignitions, attribution shares or ecological transitions. |
| The grid and core inputs passed the audit | Substantiated | 12,588 core cells and 0 core rows with missing or nonfinite values under the published checks. |
| The forest masks select different landscapes | Substantiated | 79.56% versus 42.72% of core cells. The original low-probability artifact arose when the stricter optical probability mask was treated as a general forest inventory. |
| The ranking signal changes with season | Substantiated | Held-out univariate AUCs favor south-facing terrain earlier and vegetation terms during the peak window, with a stronger slope signal at peak. |
| The accessibility–risk gap survives access scenarios | Substantiated | 9 tested combinations have density below the district-wide average. This is an operational association. |
| Roads cause or suppress the measured fires | Weak / Refuted / Dropped | Road distance is confounded with built-up cover, terrain and fuels. Ignition and response effects cannot be identified from this design. |
| Winter NDMI is an independent predictive breakthrough | Weak / Refuted / Dropped | High redundancy and only +0.0042 held-out Spearman gain support a small incremental contribution. |
| Frozen risk scores are operationally useful | Moderately Substantiated / Qualified | Accessible Pine Model 2 AUC is 0.645 and its top group captures 32.45% of accessible fire-days compared with 69.13% for the Oracle. |
| Unclustered knapsack is consistently best | Weak / Refuted / Dropped | At 20% budget the Greedy plan captured more observed fire-days. |
| Contiguity reduces fragmentation | Substantiated | The stronger tested adjacency weights reduced patches by 64%–84%, with small changes in observed exposure. |
| Hubs can improve the risk–transport trade-off | Moderately Substantiated / Qualified | Regional Model 2 plans capture more observed fire-days than B1 in the tested scenarios, with longer tonne-weighted hauls. Case assumptions govern deployment. |
| Joint routing and rook contiguity improve the tested five-hub trade-off | Substantiated within the modeled scenarios | At λ multiplier 0.30, patches fall from 264 to 89 and observed fire-days rise from 286 to 293. The gap is 0.41%. |
| Intercepted exposure equals prevented fire | Weak / Refuted / Dropped | Treatment effectiveness still needs field estimation. This design measures fire exposure inside selected cells. |
| Weather caused specific year-to-year swings in our data | Weak / Refuted / Dropped | The model includes no weather covariates. It measures spatial susceptibility under the sampled seasonal and temporal design. |

> **Limitations to say out loud** — The 1,000–1,800 m band can include broadleaf oak. Pine supply is tested with f_pine values 0.40, 0.60, 0.80. Costs are normalized units. Mapped OSM forest tracks total 173.4 km and may be under-mapped. Median snap offset is 0.79 km and lies outside road haul. This is a single-district spatial susceptibility study. Weather-aware modeling and out-of-district validation in Pauri Garhwal are future work.

## 11 · Where to find the report and every stage

- Final DTU B.Tech report (PDF) (project workspace)
- LaTeX report source (project workspace)

| Script | What it does | Main inputs | Main outputs |
| --- | --- | --- | --- |
| stage1_almora_pipeline.py (project workspace) | Makes the common analysis grid. | Earth Engine layers and cache, FIRMS archives, OSM | Master CSV, grid GeoPackage, audit and hotspot map |
| stage1b_deep_audit.py (project workspace) | Checks forests, fire season and roads. | Stage 1 grid and cache, extracted detections | Diagnostic statistics and explanations in the Stage 1 audit |
| stage1_verify.py (project workspace) | Proves key math and checks the handoff. | Master CSV, grid GeoPackage and local audit evidence | Verification report and structured JSON evidence |
| stage2a_checks.py (project workspace) | Tests potential confounding and access rules. | Master grid data and cleaned detections | Seasonal AUC, correlated predictors and threshold checks |
| stage2b_risk_model.py (project workspace) | Fits, tests and explains the frozen risk models. | Core features, fire outcomes and spatial blocks | Frozen risk scores, validation, importance and SHAP figure |
| stage3_policy_overlay.py (project workspace) | Ranks and maps areas by risk and access. | Stage 1 grid and Stage 2 risk scores | Policy zones, capture tables, fragmentation and maps |
| stage4a_milp_core.py (project workspace) | Selects affordable clearing patches. | Frozen scores, eligibility, cost proxies and grid adjacency | Knapsack and contiguity solutions, baseline ladder and figures |
| stage4b_briquette_hubs.py (project workspace) | Opens hubs and routes selected supply. | Accessible cells, frozen scores, network and capacity scenarios | GraphML, scenario audit, assignments and catchment maps |

- [Stage 1 locked JSON](../outputs/stage1/stage1_verified_summary.json)
- [Stage 2A locked JSON](../outputs/stage2/stage2a_checks_summary.json)
- [Stage 2B locked JSON](../outputs/stage2/stage2b_model_summary.json)
- [Stage 3 locked JSON](../outputs/stage3/stage3_policy_summary.json)
- [Stage 4A locked JSON](../outputs/stage4/stage4a_milp_summary.json)
- [Stage 4B locked JSON](../outputs/stage4/stage4b_hubs_summary.json)
- [Stage 5 locked JSON](../outputs/stage5/stage5_upgrades_summary.json)

- [Stage 5 report tables](../outputs/stage5/stage5_tables.md)
- [Historical spatial CV benchmark CSV](../outputs/stage5/stage5_spatial_cv.csv)
- Study guide generator (project workspace)

- [stage1 audit and decisions](stage1_audit_and_decisions.md)
- [stage1 findings and analysis](stage1_findings_and_analysis.md)
- [stage2 findings and analysis](stage2_findings_and_analysis.md)
- [stage3 findings and analysis](stage3_findings_and_analysis.md)
- [stage4 findings and analysis](stage4_findings_and_analysis.md)
- REPORT HANDOFF BUNDLE (project workspace)
- PROJECT MANIFEST (project workspace)

## 12 · Viva questions and verified references

### Why a 500 m analysis grid?

It joins fine terrain and vegetation to coarser nominal VIIRS footprints and gives each operational cell 0.25 km². This smooths local detail and gives neighboring cells shared signals. It does not make a thermal anomaly a precise ignition point.

### Why UTM Zone 44N?

EPSG:32644 places the district in a suitable local metric grid. Equal projected cell sides and meter-based cutoffs make distances, areas and rook-neighbor operations consistent. Reporting maps can still display longitude and latitude.

### How did you prevent temporal and spatial leakage?

Historical 2019–2023 features and labels determine the fitted models, with paired earlier fire history for the history-based models. Whole spatial blocks were held out during training checks. Model 1b’s random-fold ρ was 0.395, spatial-fold ρ was 0.368, and 2024–2026 was held back for final evaluation.

### Why is AUC around 0.65 when some papers report 0.90?

Model 2 achieved 0.661 on Tree-Dominated Land and 0.645 on Accessible Pine. Compare outcome definitions, domains, time splits and spatial independence before interpreting another AUC. Higher values can reflect a different problem or evaluation design. This study cannot diagnose leakage in a paper it has not audited.

### Why did NDMI look important yet add so little?

Correlated vegetation measures share predictive information. SHAP describes the fitted model; removing NDMI and refitting changes held-out Spearman ρ by +0.0042. Those answers refer to different questions.

### Do roads start fires or help stop them?

Both are plausible mechanisms. Road distance and built probability had ρ -0.528, and the road feature contributed little in the permutation check. A causal answer requires incident attribution or an independent intervention design.

### Is Tree-Dominated Land the official Forest Survey of India cover?

Our 79.6% figure is a share of core cells passing satellite tree and crop rules. Official FSI cover uses a minimum mapped area of one hectare and at least 10% canopy, irrespective of ownership. The two measures use different units and definitions. Reconcile boundaries, epochs, units and definitions before comparing. [Forest Survey of India, forest cover assessment](https://fsi.nic.in/uploads/isfr2023/isfr_book_eng-vol-1_2023.pdf)

### How do you distinguish pine and oak?

The 1,000–1,800 m band is an elevation proxy and includes mixed stands and oak. The pine-fraction sweep tests how supply assumptions change plans. Species validation requires field observations or an independently validated species map.

### Why did the plain knapsack trail Greedy at the largest budget?

It optimizes predicted rates under costs. On held-out labels its 20% plan captured 473 versus 494 for Greedy. Positive contiguity has a separate value for planning because it groups cells into fewer work patches.

### What is different from the IIT Roorkee work?

The literature modeled needle-to-electricity supply and gasification economics. This project builds a spatial risk model, checks it on later fire-days and chooses clearing sites and briquette hubs subject to slope, road and capacity constraints. The earlier studies provide a local benchmark for problem design. [Gawande, Halba and Arora, Almora decentralized electricity supply chain (2023)](https://doi.org/10.1016/B978-0-443-15274-0.50538-2) · [Halba and Arora, Almora gasification supply chain (online 2024, issue 2025)](https://doi.org/10.1007/s11356-024-33592-4)

### Can hubs alone stop Almora’s fires?

Even clearing every eligible Accessible Pine cell covers only 29.88% of core exposure. The modeled micro-unit Full ML plan covers 0.45%. Exposure capture needs a field effectiveness estimate before it can be interpreted as avoided fires.

### What will weather and Pauri Garhwal add?

Weather and fuels measured through time could support forecasts and help describe season-to-season variation. A separately audited Pauri Garhwal deployment would test geographic transfer. Terrain, access, ignition practices and pine distribution could all differ.

### Why can the modeled five-hub gain be positive while its interval includes zero?

The fixed Model 2 plan intercepted +70 more fire-days in the full evaluation area. Resampling complete tiles changes their representation. The interval [-21.1, +163.0] crosses zero, so the spatial comparison is uncertain.

### What did co-optimizing hubs and contiguity change?

The λ multiplier 0.30 plan jointly chose cells and hubs. Its 89 patches compare with 264 in the archived risk plan. This is a modeled planning comparison under shared constraints. The relative MIP gap is 0.41%.

### References

Regional background figures come from the attributed external publications. Project results come from the seven locked JSON files, with early Stage 1 audit diagnostics and the elevation-proxy definition read from their named narrative sources.

- [Uttarakhand fire nodal officer interview](https://indianexpress.com/article/india/over-90-per-cent-of-forest-fires-are-man-made-uttarakhand-wildfire-5201763/)
- [MoEFCC and World Bank, forest fire management and officer survey](https://documents1.worldbank.org/curated/en/333281529301442991/pdf/127284-Forest-Fire-Prevention-Management-8Oct2018.pdf)
- [Singh et al., chir pine, climate and fire in Uttarakhand](https://doi.org/10.1007/s42965-023-00306-9)
- [IIRS, Uttarakhand fire activity and Pauri burn-severity assessment](https://science.iirs.gov.in/?iirs_pdf=1&post_id=2146)
- [Uttarakhand CAMPA, forest fire management](https://ukcampa.org.in/forest-fire-management)
- [When Plantations Stop Looking Like Plantations, Uttarakhand fire and forest use](https://doi.org/10.1080/24694452.2026.2688348)
- [UREDA, pine-needle and biomass policy presentation](https://cdnbbsr.s3waas.gov.in/s373f490f3f868edbcd80b5d3f7cedc403/uploads/2025/01/20250128670779974.pdf)
- [Ground Report, contemporary reporting on UREDA pilot deployment](https://www.groundreport.in/top-story/questions-over-uttarakhands-pine-needle-policy-4579370/)
- [Supreme Court order recording SHG collection and briquette/pellet activity](https://api.sci.gov.in/supremecourt/2017/6141/6141_2017_3_106_53250_Order_15-May-2024.pdf)
- [Jagran, Forest Department collection and division figures](https://www.jagran.com/uttarakhand/dehradun-city-uttarakhand-pirul-green-economy-forest-safety-income-40188625.html)
- [Gawande, Halba and Arora, Almora decentralized electricity supply chain (2023)](https://doi.org/10.1016/B978-0-443-15274-0.50538-2)
- [Halba and Arora, Almora gasification supply chain (online 2024, issue 2025)](https://doi.org/10.1007/s11356-024-33592-4)
- [Nguyen et al., fuel treatments within a fuel-break network (2024)](https://doi.org/10.1371/journal.pone.0313591)
- [Yemshanov et al., Canadian fuel-break network planning (2026)](https://doi.org/10.1371/journal.pcsy.0000117)
- [NASA, VIIRS active-fire product guide](https://www.earthdata.nasa.gov/s3fs-public/2024-07/VIIRS_C2_AF-375m_User_Guide_1.0.pdf)
- [Brown et al., Dynamic World class probabilities](https://doi.org/10.1038/s41597-022-01307-4)
- [ESA, WorldCover product and epochs](https://esa-worldcover.org/en/data-access)
- [Forest Survey of India, forest cover assessment](https://fsi.nic.in/uploads/isfr2023/isfr_book_eng-vol-1_2023.pdf)
- [Principal Scientific Adviser, briquette equipment capacity](https://www.psa.gov.in/livelihood/9923)
- [Garhwal Post, reported briquette expansion announcement](https://garhwalpost.in/forest-dept-to-establish-7-new-pirul-briquette-units-for-prevention-of-forest-fires/)
