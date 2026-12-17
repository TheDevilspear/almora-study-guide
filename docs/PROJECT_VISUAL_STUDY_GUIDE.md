# Almora · Study Guide V2

Based on V5.3. Study the lessons first, then answer each question aloud before checking. TD means Tree-Dominated Land and AP means Accessible Pine. Days in results count observed peak cell-days across 2024–26 unless specified.

## Original regional plans · five hubs

Table 5.20. Intake capacity 10,000 t/year, 15% cost cap. Mean road haul is tonne-weighted. Coverage below counts observed peak fire-days in the selected cells.

| Objective | Cells of 3,967 | Tonnes/year | Mean haul (km) | Days of 1,581 eligible | Share of 5,292 core days | Spend per cap | Intake per capacity |
|---|---|---|---|---|---|---|---|
| B1 | 442 | 9,988.33 | 8.61 | 216 | 4.08% | 79.25% | 99.88% |
| Model 2 | 462 | 9,989.85 | 17.88 | 286 | 5.40% | 99.84% | 99.90% |

The paired 95% interval for the difference of 70 days extends from −21.1 to 163 days. These are recorded days in selected locations. No fires prevented were measured.

## 1 · Start here

Imagine you have one crew and enough time for one hillside. The mill wants more needles. The fire team wants to reach places where fires recur. These goals can send the very same crew in opposite directions.

### Words in this lesson

| Term | Meaning |
|---|---|
| Cell | A fixed square on the map. |
| Exposure | Recorded fire activity in the area of interest. |
| Biomass | The mass of plant material, here fallen pine needles. |

### First visit · follow one square

Imagine a spreadsheet laid over a map. Each row describes a 500 m square called a cell. Write ALM_01112 at the top of a page. Keep three columns for what we observed, what we predicted and what a crew might do.

Start with the two hills below. In chapters 2–4, find out what satellites can see and which squares crews might reach. In 5–7, predict how many dates will show fire activity and check the predictions against later years. In 8–10, spend a limited budget and trace your square to a plant. Use 11–13 to check the evidence and 14–16 to practise explaining it.

One fire-day means one cell with at least one qualifying detection on one date. If a satellite sees heat twice in the same square today and once tomorrow, record three detections and two fire-days.

**What did we study?** We asked how much recorded peak-season fire exposure a feasible pine-needle collection plan could reach in Almora.

*How did you test it?* We ranked cells using earlier data, constructed plans with access, cost and processing limits, then counted later fire-days in the chosen cells.

**Why B1 versus Model 2?** B1 names a planning rule that favours estimated biomass. Model 2 names a predictor whose scores drive an exposure-first plan.

*Where is Model 1?* Models 1a and 1b predict exposure too. Compare 1b with 2 to study history. Compare B1 with a Model 2 plan to study objectives.

**What is a cell?** A fixed square on the map. Every square gets an ID so we can join terrain, vegetation, access and detections.

*What is a fire-day?* One cell with at least one qualifying detection on one date. Three sightings there that day count once. The same fire in two cells can count twice.

**What is exposure here?** We use peak fire-days as a record of detected activity. Covering a day means its cell falls in our selection.

*Can we claim fires prevented?* No. A mapped overlap cannot tell us what would have happened if crews actually removed litter.

**How would you explain the whole study in one breath?** Map comparable squares, predict peak-season fire activity, restrict collection to plausible sites, then compare feasible plans against later detections.

*What is the unit of the decision?* A whole cell for selection, tonnes per year for processing and cell-days over three seasons for evaluation.

## 2 · Understanding Almora

Chir pine sheds needles that can form a dry, continuous layer on the ground. A surface fire can travel through that layer. Collectors could take some litter to a plant that compresses it into fuel briquettes. In steep country, the journey from the tree to the road may be the hardest part.

### Words in this lesson

| Term | Meaning |
|---|---|
| Briquette | Compressed material used as fuel. |
| Yield | Material available per unit of land and time. |

**Why start in Almora?** Almora is a Himalayan district in Uttarakhand, India. Pine, steep slopes and uneven roads make it possible to study a practical conflict between exposure and supply within one district.

*Why avoid district averages?* A road beside one slope cannot serve every slope equally. A district total hides who can reach the material.

**What does the affidavit establish?** Uttarakhand collected about 3,830 tonnes statewide for existing processing units in the 2024 forest-fire season. See reference [33], Annexure 3, printed p. 299.

*Can you infer a collection rate?* No. The total lacks a matching measured denominator for recoverable litter. It also gives no Almora yield.

**Were seven plants operating in Almora?** Reference [6] describes a proposal spanning several divisions. Our seven small units are a scenario.

*What would you check locally?* Confirm plant locations, seasonal staffing, actual intake, storage, access permissions and the price paid to collectors.

**Why leave some needles behind?** Litter also protects soil and cycles nutrients. Removing too much could harm the slope.

*How would you design a pilot?* Agree removal limits with residents and foresters, sample recoverable mass and repeat measurements of soil and fuel depth on treated and comparison plots.

## 3 · Dataset lab

Start with a place, a date and a measurement. A satellite sees a patch of ground, a road file traces lines and an elevation map stores heights. Give each observation a cell ID before combining the layers. Keep dates so future outcomes cannot become predictors.

### Words in this lesson

| Term | Meaning |
|---|---|
| Band | A range of wavelengths measured by a sensor. |
| Raster | A grid of pixel values. |
| Vector | Points, lines or polygons with attached information. |
| CRS | The coordinate reference system tells you how to place numbers on Earth. |

### From sunlight to a number

Sunlight strikes leaves. A sensor above Earth records light in wavelength ranges called bands. Processing corrects for the atmosphere to estimate surface reflectance, the fraction of incoming light the surface reflects. A pixel stores a value for one patch of ground.

Healthy leaves often absorb red light and reflect near-infrared light (NIR). Compare those bands for greenness (NDVI). Swap red for shortwave infrared (SWIR), which responds to water absorption, for a moisture indicator (NDMI). Neither index weighs dry needles.

Try these invented Sentinel-2 reflectances. B4 is red, B8 is NIR and B11 is SWIR. Subtract the two readings and divide by their sum. With B8 = 0.60 and B4 = 0.20, NDVI = 0.40 / 0.80 = 0.50. With B11 = 0.40, NDMI = 0.20 / 1.00 = 0.20.

Keep positive bands and Cloud Score+ cs ≥ 0.60 on days 15–74 of each year. Take the median index at each pixel across the period, then average within each square. An annual window ends on March 14 in leap years and March 15 otherwise. FIRMS uses heat observations in a separate stream.

### Read three files before joining them

1 · FIRMS points. These invented CSV rows show the input format. Assume all three locations fall in the same cell, inside Almora. Type 0 means vegetation. A blank type also passes. Confidence n and h pass, l fails.

```csv
latitude,longitude,acq_date,acq_time,confidence,type,frp
29.5264,79.9706,2022-04-10,0520,n,0,1.4
29.5264,79.9706,2022-04-10,0710,h,0,2.1
29.5264,79.9706,2022-04-11,0530,l,0,0.5
```

Count before scrolling. Two observations survive because their acquisition times differ and both pass confidence screening. They share a date, so the target increases by one fire-day. FRP measures radiative power in megawatts.

2 · A raster is a rectangle of numbers. Here is a small invented red-band image before aggregation. Read rows from north to south. Each value represents a pixel’s reflectance.

| West | Centre | East |
|---|---|---|
| 0.10 | 0.12 | 0.18 |
| 0.14 | 0.20 | 0.16 |
| 0.11 | 0.09 | 0.13 |

Compare that with real baseline NDVI from the master table, arranged geographically. Each value now represents a 500 m square. ALM_01112 is in the centre. The two grids illustrate different scales and quantities.

| West | Centre | East |
|---|---|---|
| 0.69 | 0.654 | 0.584 |
| 0.622 | 0.676 | 0.66 |
| 0.613 | 0.623 | 0.616 |

3 · A road is an ordered line with attributes. Here is the first cached OpenStreetMap driving edge, after import into the project. Its road class and reference describe the line.

| osmid | highway | ref | length (m per edge) |
|---|---|---|---|
| [267392115, 244500700] | trunk | NH309A | 2825.7238572377396 |

The first two vertices in UTM 44N metres, rounded to one decimal place, are (410507.6, 3266000.6) → (410530.1, 3265973.1). The stored length covers the whole edge. Measure from each cell centre to the closest point along the buffered road network. A later routing step follows connected roads to a hub.

### Master CSV · every column

Read the value for ALM_00171 beside each field. Boolean means True or False. A fraction of 0.50 means half. A zero count means no qualifying detection was recorded. A missing measurement is unknown.

The suffix 19_23 covers five baseline years and 24_26 covers three evaluation years. The FIRMS record ends on 31 October 2026. Peak always means March 16 through June 15 inclusive. Keep later measurements, combined-period counts and later outcomes out of the predictor set. Even baseline fields must precede the target when building fire history.

| Column | ALM_00171 | Unit | Source | How to read it |
|---|---|---|---|---|
| cell_id | ALM_00171 | ID | Grid | Join this square across tables. Keep leading zeros. |
| utm_x | 382750.0 | m | UTM 44N | Locate the centre by its easting for distance calculations. |
| utm_y | 3259750.0 | m | UTM 44N | Locate the centre by its northing for distance calculations. |
| inside_frac | 1.0 | 0–1 | GAUL intersection | Share of the square inside Almora. Multiply by 100 for percent. |
| tile_id | T_38_325 | ID | 10 km grid | Keep neighbours together in spatial validation. |
| is_core_cell | True | Boolean | Boundary | Keep squares at least half inside Almora. |
| lon | 79.790834 | degrees | WGS84 | Plot the centre’s longitude on a web map. |
| lat | 29.461715 | degrees | WGS84 | Plot the centre’s latitude on a web map. |
| dw_built_prob | 0.04968593335993071 | 0–1 | Dynamic World 2019–23 | Mean probability of built land. Check settlement influence. |
| dw_crop_prob | 0.05393112726129719 | 0–1 | Dynamic World 2019–23 | Mean probability of crops. Exclude crop mixtures from the primary mask. |
| dw_shrub_prob | 0.11030715893338272 | 0–1 | Dynamic World 2019–23 | Mean probability of shrub and scrub. Check mixed vegetation. |
| dw_tree_prob | 0.5952027053395037 | 0–1 | Dynamic World 2019–23 | Mean probability of trees. Define the dense mask. |
| elev_m | 1772.7898154814834 | m | SRTM | Mean height above sea level for the pine belt. |
| p19_23_ndmi | 0.15075461487648076 | −1 to 1 | Sentinel-2 2019–23 | Cell mean of pre-peak median moisture index. Baseline. |
| p19_23_ndvi | 0.6878393194472322 | −1 to 1 | Sentinel-2 2019–23 | Cell mean of pre-peak median greenness index. Baseline. |
| p24_26_ndmi | 0.12654551246390802 | −1 to 1 | Sentinel-2 2024–26 | Cell mean of pre-peak median moisture index. Evaluation only. |
| p24_26_ndvi | 0.6756947134936293 | −1 to 1 | Sentinel-2 2024–26 | Cell mean of pre-peak median greenness index. Evaluation only. |
| slope_deg | 27.693306792031933 | degrees | SRTM | Mean steepness for access and clearing effort. |
| south_pct | 0.0039953129191196155 | 0–1 | SRTM | Share facing 135° through 225°. Describes solar exposure. |
| wc_tree_pct | 0.993999971764573 | 0–1 | WorldCover 2021 | Share of pixels labelled trees for screening and supply. |
| fires_19_23 | 2.0 | detections | FIRMS 2019–23 · all dates | Count qualifying observations, including repeat passes. Baseline. |
| fire_days_19_23 | 1.0 | cell-days | FIRMS 2019–23 · all dates | Count distinct active dates. Baseline. |
| fire_days_per_yr_19_23 | 0.2 | days/cell/year | FIRMS 2019–23 · all dates | Divide active dates by 5 years to compare rates. Baseline. |
| burn_years_19_23 | 1.0 | years | FIRMS 2019–23 · all dates | Count years with activity to assess recurrence. Baseline. |
| frp_sum_19_23 | 1.07 | MW | FIRMS 2019–23 · all dates | Sum sampled fire radiative power as a signal of activity. This does not measure energy. Baseline. |
| frp_max_19_23 | 0.55 | MW | FIRMS 2019–23 · all dates | Identify the strongest observed signal. Baseline. |
| fires_24_26 | 1.0 | detections | FIRMS 2024–26 · all dates | Count qualifying observations, including repeat passes. Evaluation only. |
| fire_days_24_26 | 1.0 | cell-days | FIRMS 2024–26 · all dates | Count distinct active dates. Evaluation only. |
| fire_days_per_yr_24_26 | 0.3333 | days/cell/year | FIRMS 2024–26 · all dates | Divide active dates by 3 years to compare rates. Evaluation only. |
| burn_years_24_26 | 1.0 | years | FIRMS 2024–26 · all dates | Count years with activity to assess recurrence. Evaluation only. |
| frp_sum_24_26 | 1.26 | MW | FIRMS 2024–26 · all dates | Sum sampled fire radiative power as a signal of activity. This does not measure energy. Evaluation only. |
| frp_max_24_26 | 1.26 | MW | FIRMS 2024–26 · all dates | Identify the strongest observed signal. Evaluation only. |
| fires_raw_19_26 | 3.0 | detections | FIRMS 2019–26 | Audit the count after deduplication, district and vegetation filters, before confidence screening. Never use as history. |
| peak_fires_19_23 | 2.0 | detections | FIRMS 2019–23 · peak | Count qualifying observations, including repeat passes. Baseline. |
| peak_fire_days_19_23 | 1.0 | cell-days | FIRMS 2019–23 · peak | Count distinct active dates. Baseline. |
| peak_fire_days_per_yr_19_23 | 0.2 | days/cell/year | FIRMS 2019–23 · peak | Divide active dates by 5 years to compare rates. Baseline. |
| peak_burn_years_19_23 | 1.0 | years | FIRMS 2019–23 · peak | Count years with activity to assess recurrence. Baseline. |
| peak_frp_sum_19_23 | 1.07 | MW | FIRMS 2019–23 · peak | Sum sampled fire radiative power as a signal of activity. This does not measure energy. Baseline. |
| peak_fires_24_26 | 1.0 | detections | FIRMS 2024–26 · peak | Count qualifying observations, including repeat passes. Evaluation only. |
| peak_fire_days_24_26 | 1.0 | cell-days | FIRMS 2024–26 · peak | Count distinct active dates. Evaluation only. |
| peak_fire_days_per_yr_24_26 | 0.3333 | days/cell/year | FIRMS 2024–26 · peak | Divide active dates by 3 years to compare rates. Evaluation only. |
| peak_burn_years_24_26 | 1.0 | years | FIRMS 2024–26 · peak | Count years with activity to assess recurrence. Evaluation only. |
| peak_frp_sum_24_26 | 1.26 | MW | FIRMS 2024–26 · peak | Sum sampled fire radiative power as a signal of activity. This does not measure energy. Evaluation only. |
| offseason_fire_days_19_23 | 0.0 | cell-days | FIRMS 2019–23 | Subtract peak days from all dates to check seasonality. Baseline. |
| offseason_fire_days_24_26 | 0.0 | cell-days | FIRMS 2024–26 | Subtract peak days from all dates to check seasonality. Evaluation only. |
| road_dist_m | 169.0 | m | Buffered OSM | Straight distance from centre to nearest drivable road. Primary access test. |
| drive_or_track_dist_m | 169.0 | m | Buffered OSM | Straight distance from centre to nearest drivable road or track. Alternative access check. |
| is_forest_primary | True | Boolean | Core + cover | Tree-Dominated Land requires a core cell with WorldCover trees ≥ 0.50 and Dynamic World crops < 0.15. |
| is_forest_dense | True | Boolean | Core + cover | Dense-Canopy Forest requires a core cell with Dynamic World trees ≥ 0.50. |
| is_pine_primary | True | Boolean | Cover + SRTM | Tree-Dominated Land at 1,000–1,800 m inclusive. A pine proxy. |
| is_acc_pine_primary | True | Boolean | Pine + OSM + SRTM | Tree-Dominated Land pine with road distance ≤ 500 m and slope ≤ 30°. Screen for feasible collection. |
| is_pine_dense | True | Boolean | Cover + SRTM | Dense-Canopy Forest at 1,000–1,800 m inclusive. A pine proxy. |
| is_acc_pine_dense | True | Boolean | Pine + OSM + SRTM | Dense-Canopy Forest pine with road distance ≤ 500 m and slope ≤ 30°. Screen for feasible collection. |

### Understanding the dataset from scratch

Start with a CSV you already know. A row describes something, columns describe its attributes, and an ID lets you match it to another table. GIS, short for geographic information systems, adds a way to show where that thing is. The geometry says where to draw it. A coordinate reference system, or CRS, says how to interpret those coordinates.

### What geospatial data looks like

| Data structure | What it could look like in a file | What you would see on a map |
|---|---|---|
| Vector point | A longitude and latitude pair, plus attributes such as a date and confidence. | A dot. An active-fire detector's dot locates a detection, with uncertainty around the actual fire. |
| Vector line | An ordered sequence of coordinate pairs, with road attributes alongside it. | A road drawn as connected segments. A GIS can measure distances to the line. |
| Vector polygon | A closed sequence of vertices, with attributes such as a district name or cell ID. | A district outline or a filled square. The polygon has an area you can intersect with another shape. |
| Raster | A rectangular array of pixels with a map origin, pixel size and CRS. Each band supplies a separate value at a pixel. | An aerial image, a green-to-brown vegetation layer, or a color scale for elevation. Pixels may contain numbers or category codes. |
| Road graph | A table of nodes and a table of edges connecting node IDs, with lengths or other weights. | A network of junctions and traversable links. Routes follow connectivity even when points look close on the map. |

A familiar CSV can already be spatial A CSV with longitude and latitude can be drawn as points once the software knows those columns and their CRS. A cell-center pair marks the middle of a square. Its GeoPackage record stores the actual footprint, which is what you need for an area calculation or a point-in-cell join.

Here is a small GeoJSON feature. This point uses the real center of the example cell below. Its geometry stores longitude first and latitude second. Its properties carry the same ID you would look up in a CSV.

```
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
|---|---|---|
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

- [Stage 1 audit and source history](../docs/stage1_audit_and_decisions.md)

### How the pipeline turned layers into rows

| Transformation | A CSV analogy | What it did here |
|---|---|---|
| Set the CRS and reproject | Convert all measurements to a common unit first. | GPS longitude and latitude in WGS 84 are degrees. The working grid uses UTM zone 44N in meters, so a 500 m square and road distances have a common metric scale. Reprojection changes coordinate values while preserving the represented place. |
| Clip and draw a common grid | Filter records to the study area, then define the unit of a row. | The full district grid keeps 13,013 squares with positive district overlap. A cell is marked core when at least half of it lies in Almora. The core group contains 12,588 cells. Grid polygons are full squares, with inside_frac recording the district overlap. |
| Composite and summarize rasters by zone | Group by cell_id and compute summaries. | The pipeline removes unsuitable optical pixels, computes indices and makes period composites. Across pixels in each square it calculates summaries such as mean NDMI and tree-cover fraction. This step is called zonal statistics. Finer pixels become compact cell-level attributes. |
| Spatially join detections to polygons | Look up a key by testing location before you merge. | After filtering dates, fire type and confidence and clipping to the district, the pipeline asks which grid square intersects each point. It assigns a point once even when it touches a grid edge. Counting unique dates per cell yields fire-days, so multiple detections in a cell on one date count as one cell-day. |
| Measure access and build masks | Add derived columns and Boolean filters. | The nearest-road join measures from cell centers to the buffered mapped lines in meters. Forest, pine-belt and accessible-pine masks then apply vegetation, elevation, road and slope rules. Reported district network length uses clipped undirected geometry. Hub haul is a different calculation that follows road links. |
| Write a table and a map-ready copy | Export the same keyed records in two useful formats. | The CSV holds attributes and center coordinates for modeling. The GeoPackage stores the square polygons and attributes for spatial work. Both use cell_id. Stage 2 can train on the tabular features and join its scores back to the polygons for maps. |

### Follow one real cell: ALM_00171

This accessible-pine cell has recorded peak fire-days in both periods. It is an example of how the files connect. The display rounds coordinates or measurements only where indicated.

```
cell_id,utm_x,utm_y,road_dist_m,peak_fire_days_19_23,peak_fire_days_24_26
ALM_00171,382750.0,3259750.0,169.0,1.0,1.0
```

| Read this as | Saved values for the same cell |
|---|---|
| Center as GPS coordinates | 79.790834 longitude, 29.461715 latitude (degrees) |
| Area on the map | EPSG:32644 polygon bounds x = 382500 to 383000 m and y = 3259500 to 3260000 m, read from the saved GeoPackage geometry |
| District overlap | inside_frac = 1.0; is_core_cell = True |
| Raster summaries | elev_m = 1772.8 m, slope_deg = 27.7°, wc_tree_pct = 99.4% as a fraction formatted as a percentage |
| Operational access | road_dist_m = 169.0 m; is_acc_pine_primary = True |
| Modeling time split | Observed peak fire-days: 1 in 2019–2023 and 1 in 2024–2026. Later outcomes are held back for evaluation. |

One row can hold columns with different roles The master CSV retains both periods for analysis and auditing. The frozen prediction uses eligible historical inputs. Columns named p24_26 or ending 24_26 pertain to the later period. Their presence in the file does not make them training inputs.

### Open the files and try the workflow

- Open the [master CSV](../outputs/stage1/almora_500m_master.csv) and find ALM_00171. Look at the center coordinates and the fire-day totals.

- Open the [grid GeoPackage](../outputs/stage1/almora_500m_grid.gpkg) in a GIS viewer. Find ALM_00171 in the attribute table and select it. The same row now highlights a square on a map.

- Add the [district GeoJSON](../outputs/stage1/cache/almora_boundary.geojson) and [drivable road layer](../outputs/stage1/cache/osm_drive_edges.gpkg) . Notice that a district is a filled shape and roads are lines. Use the [Stage 1 browser map](../outputs/stage1/stage1_visual_verification.html) for the prepared overview.

**What is FIRMS?** NASA’s Fire Information for Resource Management System distributes thermal detections. We used Visible Infrared Imaging Radiometer Suite (VIIRS) observations from Suomi NPP and NOAA-20.

*Which detections survived?* Nominal or high confidence with vegetation type 0 or missing type. Weak signals and repeat passes need careful treatment.

**Why might a fire be missed?** Cloud, short duration, canopy or a satellite passing at the wrong hour can hide a fire.

*Does a hotter detection mean larger burned area?* No. Fire radiative power measures energy release rate at observation. Burned area requires different evidence.

**What does Sentinel-2 add?** Reflected light in different bands gives clues about vegetation and moisture before the peak season.

*How do you screen the images?* Use harmonised surface reflectance, positive band values and Cloud Score+ cs at least 0.60. A clear image still has measurement error.

**Why days 15–74?** They keep the optical summary before peak fire activity. Count from 1 January as day one.

*Does that always end on 15 March?* Leap years end this window on 14 March. The fire target uses calendar dates every year, 16 March through 15 June inclusive.

**Why two land products?** WorldCover 2021 labels land classes. Dynamic World supplies probabilities that can be averaged across baseline images.

*Was the last day lost?* The exclusive end date was checked. Extending to 1 January 2024 still gave 678 scenes. The last was 27 December 2023.

**How do you combine pixels of different sizes?** Summarise each layer over a common square. A mean gives typical elevation and a class fraction gives the share of pixels labelled tree.

*What information disappears?* The same average can describe a uniform slope or a mixture of cliffs and flats. Local checks still matter.

## 4 · Grid & access

Lay a 500 m mesh over the district. First keep squares mostly in Almora. Then ask whether their cover resembles tree-dominated land, whether elevation suits pine and whether a crew could plausibly reach them. At every step count what you excluded.

### Words in this lesson

| Term | Meaning |
|---|---|
| Mask | A yes or no rule for including a cell. |
| Proxy | An indirect clue, such as elevation for possible pine habitat. |
| Hectare | 10,000 square metres. |

### Try the access test on ALM_01112

Find ALM_01112 in the satellite export. Its baseline greenness is 0.676 and its moisture index is 0.256. Join these to terrain and land cover by cell ID. The whole square lies inside Almora. WorldCover labels 99.28% of it as trees, above 50%. The mean crop probability of 0.0416 is below 0.15. It qualifies as Tree-Dominated Land. At 1,265 m it also lies inside the pine elevation belt.

The map shows a mean slope of 29.26° and a road distance of 151.5 m. Compare those with 30° and 500 m. Both pass. If slope rose to 31°, the cell would remain in the pine belt but fail access. The mapped road snapshot is retrospective, so check conditions locally.

**Why use EPSG:32644?** UTM zone 44N puts coordinates in metres, so a 500 m side and a road distance have a consistent meaning.

*Why 500 m?* It gives a common working scale near the 375 m VIIRS footprint. Averaging fine inputs cannot localise a detection to an individual tree.

**How are boundary cells treated?** 13,013 cells intersect the district. At least half the cell must lie inside for it to join the 12,588 core cells.

*What is nominal area?* Counting all 25 hectares of a retained square gives a convenient area. An edge square may extend beyond the boundary.

**Define Tree-Dominated Land.** A core cell with WorldCover tree fraction at least 0.50 and mean Dynamic World crop probability below 0.15.

*Define Dense-Canopy Forest.* A separate sensitivity mask requires a core cell and mean Dynamic World tree probability at least 0.50. It need not pass the first mask.

**How do we infer pine?** Within each forest mask keep elevation from 1,000 to 1,800 m inclusive. This is a habitat proxy.

*What could go wrong?* Other trees grow in the same band and pine may occur outside it. Species plots would test misclassification.

**What does accessible mean?** A pine proxy cell must be within 500 m of a drivable road and have slope at most 30 degrees.

*Would 500 m and exactly 30 degrees pass?* Yes. Both limits include equality. A ravine, private land or unsafe footing could still block the route.

**Why distinguish clipped and buffered roads?** Clip unique undirected geometry inside Almora for network totals. Keep nearby outside roads when calculating distance so boundary cells are treated fairly.

*What lengths were reported?* 3,675.592 km of roads and 173.381 km of tracks inside the district. Tracks enter the alternative distance measure.

## 5 · Machine learning

Think of one row per place. Inputs such as slope are features. The quantity to learn is the target. Training adjusts a rule using examples with known targets. Prediction applies that rule without looking at the later answers.

### Words in this lesson

| Term | Meaning |
|---|---|
| Feature | An input used to make a prediction. |
| Target | The quantity a model learns to predict. |
| Leakage | Using information that would be unavailable for a valid prediction. |

### Maths before modelling · five small steps

1 · Mean and rate. Add 0, 1 and 5 days and divide by three cells to get two days per cell. If those counts span two seasons, divide again by two. The rate is one day per cell per season.

2 · Probability. If two of ten comparable cells showed activity, the observed fraction with any fire is 2/10 = 0.20. A probability ranges from zero to one. A count rate can exceed one because the same cell can be active on several dates.

3 · Standardisation. A standard deviation measures typical spread around the mean. Subtract the training mean and divide by the training standard deviation. If slopes average 20° with a spread of 5°, a 30° slope scores (30 − 20)/5 = 2. This helps compare regression coefficients. Keep the training scale when evaluating later data.

4 · Logarithms. A log asks what exponent produces a number. Since e raised to 0 is 1, ln(1) = 0. A log-rate model turns a score back into a positive rate by raising e to that score. Adding ln(2) ≈ 0.693 doubles the rate. An observed zero count is allowed because the model takes the log of the expected rate.

5 · Correlation. Give three cells predictions of 0.1, 0.3 and 0.2 and later counts of 1, 4 and 2. Both rank them first, third and second in ascending order. Spearman correlation is +1 even though the magnitudes differ. A reversed order gives −1. A value near zero suggests little consistent rank agreement.

Check yourself. If every prediction doubles, what changes? The expected total doubles. The ordering stays the same, so the rank correlation stays the same.

**Why predict a rate?** Repeated fire-days matter to a collection decision. A yes or no label would give one day and six days the same value.

*Why divide by years?* The historical and evaluation windows have different lengths. Annual rates make counts comparable.

**What is a decision tree?** It asks successive questions such as whether slope exceeds a threshold. Rows ending at a leaf receive a common prediction.

*What does boosting add?* Each new shallow tree adjusts the current prediction in a direction that reduces training loss. The learning rate controls the size of each adjustment.

**What is histogram boosting?** It groups similar feature values into bins before testing splits. This reduces the number of thresholds to try.

*Why Poisson loss?* It suits non-negative count-like targets and a log link gives a positive mean. The choice alone cannot establish independent Poisson observations.

**How do you limit overfitting?** The fitted histogram gradient boosting model (HGB) used 200 iterations, maximum depth four, minimum 50 cells per leaf, learning rate 0.05, seed 42 and no early stopping.

*Why worry about neighbouring cells?* Adjacent cells can share vegetation and even a fire. A random split can put almost identical examples on both sides.

**What is leakage?** A feature or decision uses information that should only be available after the prediction date. This can make tests look too good.

*Give an example here.* Including 2024 fires in the history score before predicting 2024–26 would let part of the answer into the input.

## 6 · Meet the models

Build a predictor one group of inputs at a time. First describe a place, then add a moisture indicator, then let the model see its earlier fire record. Test on later years. A more complicated model has to earn its place.

### Words in this lesson

| Term | Meaning |
|---|---|
| Baseline | A reference period or a simple comparison method, depending on context. |
| Boosting | Learning from earlier errors by adding small models in sequence. |

### How a square gets a prediction

Each training row has clues called features and an answer called a target. A decision tree asks questions such as whether slope exceeds a threshold. The training data determine the splits. Each final group gets a prediction. Boosting adds small trees in sequence to correct errors left by earlier ones.

Model 2 learns with 2019–20 fire history and 2021–23 targets. For evaluation it uses 2019–23 history. ALM_01112 had one earlier peak date in five years, or 0.2 per year. With the other features the fitted model gives 0.2676 per year. This value comes from the saved model output. Rounding it to zero would erase information used for ranking.

**What goes into Model 1a?** Terrain, road distance, canopy, built and shrub features describe the setting without winter NDMI or fire history.

*What changes in 1b?* Add the winter normalised difference moisture index (NDMI), a moisture-related contrast between near-infrared and shortwave-infrared reflectance.

**What does Model 2 add?** Earlier peak fire-days per year, number of years with peak detections and summed peak fire radiative power.

*Why include active years separately?* Four days in one season may describe a different pattern from a day in each of four years, even if the total matches.

**How did you avoid self-prediction?** For Model 2 fitting use 2019–20 history to predict 2021–23. At evaluation use 2019–23 history to predict 2024–26.

*Why multiply by 5/2?* Scale the two-year active-year and radiative-power totals to a five-year equivalent. A per-year rate is already annualised.

**Was Model 2 clearly best?** No. In Accessible Pine, HGB AUC was 0.6446 versus 0.6392 for 1b. Paired uncertainty includes zero for the difference.

*Why carry Model 2 into planning?* It supplies the frozen history-aware scores for the scenario. Keep 1b as a comparator and avoid claiming a unique winner.

**Why include a GLM and random forest?** A generalised linear model tests a simpler response form. A random forest averages predictions from trees trained on resampled data.

*Could we substitute their plans?* The full GLM and forest have competitive accessible AUCs of 0.6479 and 0.6467. Aggregate scores alone cannot reconstruct a cell allocation.

## 7 · Validation & statistics

Imagine predicting two hillsides will see ten and five days. If they see two and one, the order is perfect but the totals are far too high. Ranking, calibration and uncertainty answer different questions.

### Words in this lesson

| Term | Meaning |
|---|---|
| Holdout | Data set aside for the final evaluation. |
| Calibration | Agreement between predicted and observed amounts. |
| Fold | A group held out in one round of validation. |

### Make the test fair

Cover the 2024–26 answer column. Freeze each score and selection rule first. Then reveal later dates. Compare the ordering for ranking and the total for calibration. Group nearby squares when checking uncertainty because one event may cross several cells.

Try a three-year forecast. A rate of 0.2676 gives 0.8028 expected peak days over three years. A single square can record two days even when its expected count is less than one. Check many squares before judging calibration.

**What is the chronological test?** Fit with the 2019–2023 baseline and evaluate against 2024–2026 peak seasons. The study cutoff of 31 October 2026 includes the full last peak.

*Is everything historical?* The roads are retrospective. The 30 November 2026 snapshot describes access in both periods, so this is a backtest.

**How does spatial validation work?** Keep whole 10 km tiles together in five folds, fitting on four groups and evaluating on the remaining group in turn.

*How does bootstrap differ?* Resample tiles with replacement for uncertainty on paired results. Use the same sampled geography for both methods, 1,000 draws, 48 tiles on Tree-Dominated Land and 44 in Accessible Pine.

**What does an AUC near 0.64 mean?** AUC is the area under the receiver operating characteristic curve. A randomly chosen positive cell tends to outrank a negative one about 64% of the time, counting ties half.

*Is that percentage accuracy?* No. There is no fixed classification threshold. AUC also ignores how many days occur in a positive cell.

**What is SHAP?** SHAP means Shapley additive explanations. For a particular prediction it allocates the difference from a baseline across features. Here the contributions are on a log-rate scale.

*Why compare permutation importance?* Shuffle a feature and measure lost ranking performance. Correlated alternatives can substitute during refitting, so dropping the feature can have a different effect.

**How well calibrated was Model 2?** Accessible Pine had 1,581 observed against 1,690.54 expected peak fire-days over three seasons. Observed divided by expected was 0.935.

*Would you recalibrate here?* An update fitted on these outcomes would need fresh validation. A common positive rescaling preserves rank but changes numerical totals.

**What is a correlation?** A summary of how two variables vary together. Spearman uses their order so a curved but consistently rising relation can score highly.

*Does correlation establish cause?* No. Slope, access and vegetation can vary together. An unmeasured common driver can affect both variables.

## 8 · Clearing optimisation

Imagine packing a bag. Each square costs effort and comes with a benefit. A knapsack algorithm chooses a whole combination that fits. In our problem the bag is a budget measured in normalised cost units.

### Words in this lesson

| Term | Meaning |
|---|---|
| Objective | The quantity a plan seeks to maximise or minimise. |
| Constraint | A limit every feasible plan must respect. |
| Solver | Software that searches for a feasible combination with a good objective value. |

### Solve a tiny collection problem

Suppose you can spend four effort units. Cell A costs three and offers five predicted days. B and C each cost two and offer three days apiece. Which whole cells fit?

Choosing A leaves one unit unused. B and C together cost four and offer six days. The objective is the total benefit, the constraint is the spending limit and the decision for each cell is yes or no. The regional plan also has to move the loads.

**What is a binary variable?** A choice x is 1 when crews take a cell and 0 otherwise. Multiplying by cost makes unselected cells cost nothing.

*What makes this a MILP?* Mixed-integer linear programming combines discrete decisions with linear constraints and an objective. Hub models also include continuous load fractions.

**Why distinguish area and cost?** An area quota takes the highest scores up to a cell count. A cost cap lets different plans select different numbers of cells.

*What does a 20% clearing budget mean?* One fifth of the cost of treating all eligible cells under the given regime. It does not prescribe one fifth of the cells.

**Why can greedy beat a solver?** The solver optimises predicted benefit. At 20% Medium cost it captured 473 observed days while the greedy comparator captured 494.

*What changed in the swap?* The shared cells covered 420 days. Greedy-only cells covered 74 versus 53 for solver-only cells despite 7.90 more predicted days for the solver.

**What is rook adjacency?** Squares sharing a side are neighbours. A connected group is a patch. A single isolated cell is a singleton.

*What does a positive edge reward do?* It adds benefit for each pair of selected neighbours. This encourages clusters without guaranteeing one continuous region.

**What happens as m rises?** At a 20% clearing cap, moving from 0 to 0.30 reduced patches from 404 to 144 and observed coverage rose from 473 to 480 days.

*Should we always use 0.30?* It was highlighted after looking at outcomes. At 0.50 coverage fell to 462. Validate a prespecified choice separately.

**How does the greedy rule actually choose?** Visit cells from highest predicted rate down. Take a cell if it fits the remaining budget and skip it otherwise.

*Can you construct a counterexample?* With budget 10, one cell costing 10 scores 9. Two cells costing 5 each score 6 each. Greedy takes 9 while the pair scores 12.

## 9 · Roads & hubs

Put a pin on each candidate plant. Each chosen square must send its estimated annual mass to open plants without overflowing any of them. Crews first reach a road, then loads travel along a network.

### Words in this lesson

| Term | Meaning |
|---|---|
| Hub | A site that receives material. |
| Capacity | How many tonnes a site can accept each year. |
| Haul | The road journey carrying a load. |

### Trace a load to the plant

For ALM_01112, multiply 25 hectares by the assumed yield of 1.62 tonnes per hectare per year, a pine fraction of 0.60 and tree cover of 0.9928. The estimated recoverable load is 24.13 tonnes per year. This is a scenario estimate.

The risk-based five-hub plan assigns the whole load to H13. The cell centre is 151.5 m from a mapped road. From the assigned network node, the route runs 42.97 km to the hub. These distances describe different legs. A crew still needs field confirmation of access and actual yield.

**What does Dijkstra’s algorithm do?** It finds shortest paths by repeatedly settling the closest unsettled node with non-negative edge lengths.

*Why avoid straight lines?* Across 99,069 pairs at least 1 km apart the median road-to-straight ratio was 2.35. Mountain roads wind around slopes.

**What does snapping mean?** Connect a cell centre to a road graph node for routing. Median offset to the assigned road node was 0.79 km.

*How can this exceed the 500 m rule?* The rule measures distance to a road line. A graph node may be farther along that line. The drive excludes the approach to it.

**Why restrict routes?** Of 25 candidate sites, retain up to eight within 45 km per cell to reduce the search. Eight cells needed the nearest-three fallback.

*Does that guarantee a global network optimum?* Only for the specified candidate set and retained routes could a solver certificate apply. Excluded routes could change the answer.

**Can one cell serve two hubs?** Yes. Fractions of a selected cell’s load can go to different open hubs. The fractions must sum to one.

*Why only one map colour?* The dominant recipient gets the colour. Sum actual flow rows to check capacity, counting each cell only once for exposure.

**What does a solver gap mean?** It compares the best feasible objective with a bound on what is possible for the mathematical problem.

*Why penalise cost if it is already capped?* The cap forbids overspending. A small subtraction favours cheaper plans within the cap and can reverse close benefits.

## 10 · Results lab

Read a planning result in order. Name the feasible land, the resource limit and the objective. Then compare tonnes, road distance and observed days. Finally ask whether the difference could vary across geography.

### Words in this lesson

| Term | Meaning |
|---|---|
| Capture | The fraction of recorded days inside selected squares for a stated region. |
| Denominator | The total used as the basis of a fraction. |

### Two real squares · from inputs to a decision

Read down the first cell, then compare the second. Hide the last row until you have picked a plan. The primary zone compares risk across the pine belt. The highest-fifth flag ranks only accessible pine. Stage 4A chooses locations under a clearing budget. Stage 4B starts again from eligible cells. The five-hub plan jointly chooses cells and routes under budget and capacity limits.

| Read across one step | Unit or basis | ALM_01112 | ALM_00171 |
|---|---|---|---|
| Inside district | fraction of square | 1.0 | 1.0 |
| Tree cover | fraction of square | 0.993 | 0.994 |
| Crop probability | mean probability | 0.042 | 0.054 |
| Height | m | 1265.4 | 1772.8 |
| Slope | degrees | 29.26 | 27.69 |
| Road access | m | 151.5 | 169.0 |
| Earlier peak detections | per cell in 2019–23 | 1.0 | 2.0 |
| Earlier peak dates | days per cell in 2019–23 | 1.0 | 1.0 |
| Model 2 | predicted peak days/cell/year | 0.2676 | 0.1458 |
| Primary zone | among pine cells | High-Risk Accessible Pine | Lower-Risk Accessible Pine |
| Highest fifth? | among accessible pine cells | True | False |
| Clearing only | Model 2 · 20% of total Medium clearing cost | Selected | Unselected |
| Model 2 plan | five hubs · 15% cost cap | H13 · 24.13 t/year · 42.97 km | Unselected |
| B1 plan | five hubs · 15% cost cap | Unselected | Unselected |
| Reveal later peak dates | days per cell in 2024–26 | 2.0 | 1.0 |

Check the result. ALM_01112 contributes two recorded peak days to the Model 2 plan. ALM_00171 qualified but neither plan chose it. Its later day therefore contributes zero to both totals. A selected square counts once even if several trucks share its load.

For the complete risk-based plan, divide 286 recorded days by 1,581 eligible days to get 18.09%. Divide the same 286 by 5,292 core days to get 5.40%. The first question is how much eligible exposure the plan reaches. The second asks how much it reaches across the core. A practical recommendation is to check the H13 route and measure available needles before committing crews. To learn whether removal changes fire activity, compare treated and comparable untreated sites over time. The overlap alone cannot answer that question.

**Why is the feasible ceiling low?** Accessible Pine contains 1,581 of 5,292 core peak fire-days. Even selecting all of it reaches only 29.88% of core exposure.

*What about the highest pine fifth?* Of 1,445 high-ranked pine cells, 1,142 fail access. They contain 987 of the group’s 1,198 days.

**What is the five-hub result?** With 10,000 t/year capacity and a 15% budget, Model 2 reached 286 days versus B1’s 216. Mean haul rose from 8.61 to 17.88 km.

*What should qualify that claim?* The paired 95% block interval for the 70-day difference runs from −21.1 to 163 days. The direction is uncertain.

**How much did the plans overlap?** 117 cells shared 72 observed days. B1 alone added 325 cells and 144 days. Model 2 alone added 345 cells and 214 days.

*Why are both near capacity?* Loads come in whole selected cells and can be split between plants. Near-full utilisation leaves little room for more mass but locations can change.

**Is the joint plan the clearing plan?** No. Five hubs add assignment, haul and capacity constraints. With m at 0.30 the joint plan reached 293 days across 89 patches.

*What is its baseline?* The original five-hub Model 2 plan at zero reward reached 286 days across 264 patches. Compare like constraints.

**Why include an oracle?** It ranks or plans using observed outcomes to illustrate hindsight potential under the stated constraints.

*Is its performance achievable in advance?* It uses unavailable future labels. A feasible timed oracle solution also need not be a certified mathematical maximum.

## 11 · Figure & table atlas

Open a figure, read the caption, identify the unit and say the conclusion aloud before revealing the answer. Each table follows the numbering in V5.3. A horizontal swipe reveals wide columns on a phone.

### Words in this lesson

| Term | Meaning |
|---|---|
| Interval | A range describing uncertainty under a specified method. |
| Scenario | A set of assumptions used to explore a possible plan. |

## 12 · Limits & fieldwork

Look deliberately for places where the plan fails. The two windows below were chosen after inspecting outcomes. They are examples of failure mechanisms. They cannot tell us how often those failures occur.

### Words in this lesson

| Term | Meaning |
|---|---|
| Counterfactual | What would have happened without the intervention. |
| Confounder | A factor related to both the intervention and outcome. |

**What happened in the northern focus?** None of 94 highly ranked cells qualified. Their 148 observed days remained outside the access screen.

*What action follows?* Investigate alternatives such as monitoring or outreach where collection is impractical. Field teams must verify actual conditions.

**Why are there two counts of 44 in the west?** Of 83 focus cells, 44 were eligible and 44 had detections. Only 23 belonged to both sets.

*How many days were eligible?* Those eligible cells covered 33 of 58 days. Repeated days explain why this differs from 23 cells.

**What does Appendix A test?** It changes the relative cost penalty and investigates cheaper assignments. With equal relative penalties the refined counts were 208 and 286.

*What remains unresolved?* The unrestricted Model 2 minimum-cost search timed out without a feasible incumbent. A fixed-site solution and relaxation leave a 10.785% global cost gap.

**What evidence would show prevention?** Compare treated and comparable untreated places over time, measuring litter, spread and severity while accounting for weather and ignition differences.

*Would you deploy district-wide?* Start with a monitored pilot. Verify species, worker safety, rights, haul times, plant demand and ecological impacts before expansion.

## 13 · Python walkthrough

Read each program as input, operation and output. Start at the saved audit. Follow cell_id from the master CSV into risk scores and then assignments. The final join can have several rows per cell, so check the unit before counting.

### Words in this lesson

| Term | Meaning |
|---|---|
| CSV | A text table whose fields are separated by commas. |
| Join | Match records from different tables using a shared key. |
| Dictionary | A Python collection that retrieves values by name. |

### Reproduce the join with plain Python

Extract the team ZIP. Save the following as trace.py beside index.html and run python trace.py. Each CSV row becomes a dictionary keyed by its column names. Change the ID to ALM_00171 and compare the empty route list.

```python
import csv
from pathlib import Path

root = Path(__file__).resolve().parent / "outputs"
cell = "ALM_01112"

def matches(file):
    with (root / file).open(encoding="utf-8-sig", newline="") as stream:
        return [r for r in csv.DictReader(stream) if r["cell_id"] == cell]

row = matches("stage1/almora_500m_master.csv")[0]
score = matches("stage2/almora_stage2_risk_scores.csv")[0]
routes = matches("stage4/stage4b_k5_assignments.csv")
print(row["is_acc_pine_primary"], score["r_hat_full_ml"])
print([(r["hub_id"], r["road_km"]) for r in routes if r["method"] == "risk"])
print("Later peak days", row["peak_fire_days_24_26"])
```

**Why must the Stage 1 audit come first?** A wrong mask or time filter propagates to every score. Check the frozen audit and totals before interpreting Stage 2.

*What would you assert?* Core IDs are unique, peak counts never exceed full counts, and accessible cells satisfy both access limits inside their pine mask.

**Why keep a random seed?** A fixed seed helps reproduce sampling and model choices.

*Is a seed sufficient?* Record software versions, input snapshots, filters, solver settings and time limits too. Timed searches may return different feasible plans.

**What is missing for a full rerun?** The saved full GLM and forest aggregates lack cell predictions, and the daily records for reconstructing their training split were unavailable for follow-up.

*Can we still audit anything?* Yes. Recompute mask counts, held-out coverage, assignment mass balances and intersections from saved rows. State exactly which checks were possible.

## 14 · Viva practice

Try answering aloud in under 30 seconds. Reveal the short answer, then explain the reasoning. Mark a question for another round if you miss its denominator or overstate the evidence.

### Words in this lesson

| Term | Meaning |
|---|---|
| Viva | An oral examination where you explain and defend your choices. |
| Evidence | Observations or results that support a claim. |

## 15 · Rapid revision

Practise the story in three passes. Explain the problem without numbers. Repeat with counts and denominators. End with the strongest objection and the field evidence you would collect next.

### Words in this lesson

| Term | Meaning |
|---|---|
| Unit | What a number measures, such as metres. |
| Rate | An amount per unit of exposure, such as days per cell per year. |

## 16 · Sources & glossary

Use the numbered references for published sources and the atlas for our results. The stage files preserve the original analysis record. Where early notes use older wording, use V5.3 for the viva.

### Words in this lesson

| Term | Meaning |
|---|---|
| Citation | A pointer to the source of a claim. |
| DOI | A persistent identifier for a publication or dataset. |

### Glossary

| Term | Plain-English explanation |
|---|---|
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
| Oracle ceiling | The oracle uses held-out outcomes. Equal-area ranking gives a hindsight ceiling. A time-limited hub search can still have a solver gap. |
| Greedy Top-K and MILP | Greedy takes the highest-ranked cells first. A mixed-integer linear program chooses cells jointly. The binary knapsack chooses clear or skip, u_ik rewards selected cells sharing a grid edge, y_j opens a hub, and z_ij routes a fraction of a selected cell’s supply to a hub. |
| Jaccard overlap | Divide the number of cells both plans select by the number selected in either plan. A small value means crews would visit largely different sites. |
| Minimum-cost tie-breaking | Once a hub plan nearly fills capacity, several plans can have similar benefit. A small clearing-and-haul penalty favors cheaper plans. The weighted objective can also reorder very close primary scores. |

## Formula cards

### Cell area

Multiply the side by itself, then convert square metres to hectares.

A = side² / 10,000

500 × 500 / 10,000 = 25 ha per square.

**Why use 25 hectares for nominal supply?** The cell is the planning unit. Boundary clipping and actual tree cover mean that its entire area need not produce litter.

### NDMI

Compare reflected near-infrared light with shortwave infrared to obtain a moisture proxy.

(NIR − SWIR) / (NIR + SWIR)

For reflectances 0.6 and 0.4 the index is 0.2.

**Is NDMI fuel moisture in percent?** No. It is a dimensionless spectral index. NDVI uses red instead of SWIR to describe greenness.

### Annual rate

Spread a count across the number of peak seasons.

r = peak cell-days / years

Five days over five years give one day per year for that cell.

**What is an expected count over the test period?** Multiply an annual prediction by three. The result can be fractional even when observations are whole numbers.

### Spearman correlation

Sort two lists separately, assign average ranks for ties and correlate the ranks.

ρ = corr(rank(predicted), rank(observed))

Predictions 2, 4, 9 and counts 1, 2, 3 give ρ = 1.

**Can perfect order coexist with poor counts?** Yes. Rank ignores the distances between values. Check calibration separately.

### Calibration

Compare the recorded total with what the model expected on the same cells.

O/E = Σ observed / Σ expected

1,581 / 1,690.54 ≈ 0.935 in Accessible Pine.

**How do you read a ratio below one?** The model predicts too many days in total. Individual cells could still be underestimated.

### Capture

Count days inside selected squares and divide by days in the comparison region.

100 × selected days / domain days

286 / 1,581 = 18.09% eligible. 286 / 5,292 = 5.40% core.

**Why quote the domain every time?** An identical selection looks much stronger if the audience assumes the wrong denominator.

### Density ratio

Compare days per cell with days per core cell.

(zone days / zone cells) / (core days / core cells)

(1,581 / 3,967) / (5,292 / 12,588) ≈ 0.948.

**What does a value above one mean?** Exposure is concentrated relative to area. It says nothing about collection costs.

### Annual supply

Scale hectares by an assumed mass per hectare, pine fraction and tree cover.

w = 25 × 1.62 × f × a

At f = 0.60 and cover a = 0.80 the proxy gives 19.44 t/year.

**Where does 1.62 come from?** About 1.67 million tonnes divided by 1.03 million hectares in the state figures discussed in [7]. Local recoverable mass needs field measurement.

### Clearing cost

Start from one effort unit. Add penalties for slope in degrees and road distance in metres.

c = 1 + α × slope / 30 + β × distance / 500

Medium sets both weights to 0.50. At 15° and 250 m this costs 1.5 units.

**What do Low and High change?** Both weights become 0.25 or 1.00 respectively. These are relative costs, without a rupee conversion.

### Knapsack

Choose whole cells whose combined costs fit while maximising predicted benefit.

max Σ vᵢxᵢ subject to Σ cᵢxᵢ ≤ B

Two selected cells costing 1.5 units each fully use a three-unit budget.

**What changes between B1 and risk planning?** v is estimated annual tonnes for B1 and predicted annual fire-days for Model 2. The feasible rules can stay the same.

### Edge reward

Add an incentive for every selected pair sharing a side.

λ = m × mean eligible rate. Bonus = λ × edges

0.30 × 0.14205 ≈ 0.04262 per edge. Two such edges add about 0.08523 objective units.

**Is the bonus observed fire activity?** No. It is an incentive inside the objective. m has no units, λ is scaled to annual benefit per edge.

### Haul and budget

Add route costs in proportion to load and road distance. Apply the fraction sent to each hub.

tᵢⱼ = γ × (wᵢ / mean w) × (kmᵢⱼ / 20)

An average load sent 10 km at γ = 0.40 adds 0.20 cost units.

**How does the joint objective combine terms?** Sum selected benefit and shared-edge rewards, then subtract ε times clearing plus routed haul cost. Budget, opening and intake constraints still apply.

### Mean haul

Weight each journey by tonnes carried so small deliveries count less.

Σ (tonnes × road km) / Σ tonnes

One tonne for 4 km and three for 8 km give (4 + 24) / 4 = 7 km.

**How do you check the intake constraint?** Sum annual tonnes arriving at each open hub across all assigned fractions. Compare separately with that hub’s annual limit.

### Table 2.1 · Research questions and their relevance to collection in Almora

Seven entries, each row links a research question to a local decision.

| Study | Problem studied | Link to the Almora decision |
|---|---|---|
| Singh et al. [19] | Fire incidence across 24 forest divisions in Uttarakhand | Division-level associations with chir pine and weather motivate a closer look at variation within Almora. |
| Thi Hang et al. [20] | Ensemble susceptibility maps and predictor contributions in the Western Himalaya | We examine which predictors influence a ranking and how much activity falls inside an affordable area. |
| Gawande et al. [7] | Pine-needle supply for electricity generation in Almora | We separate access on foot from the road journey to the plant. |
| Halba and Arora [10] | Gasifier location and seasonal transport | Annual intake and road distance constrain which hillsides can supply an open hub. |
| Nguyen et al. [14] | Placement of treatments within fuel-break networks | Our adjacency reward groups collection sites. It gives no estimate of fire spread. |
| Yemshanov et al. [22] | Fuel-break failure and wildlife connectivity | A shared boundary says little about whether a crew can cross it. |
| This study | Collection and hub location in Almora | We compare supply and exposure under common limits on access, processing and expenditure. |

**Why bring operations into a fire study?** Prior work motivates the risk question and the logistics question. A hotspot only becomes a collection candidate after both are addressed.

### Table 3.1 · Four-stage analytical pipeline

Four analytical stages, counts in cells.

| Stage | Inputs and operation | Output |
|---|---|---|
| 1 Data and audit | Sentinel-2 and Cloud Score+, terrain, vegetation, FIRMS and OSM | 12,588 core cells, verified masks and peak fire-days |
| 2 Risk model | Diagnostics, spatial validation and fitting | Predicted rates and feature contributions as shown in Figure 5.1. |
| 3 Policy overlay | Frozen ranks, area quotas and access masks | Four pine zones, 3,967 Accessible Pine cells |
| 4 Optimisation | Clearing costs, shared edges and road routes | Clearing plans and assignments to processing hubs |

**Where does prediction end?** Stage 2 produces a rate. Stage 3 ranks and screens places. Stage 4 chooses combinations under constraints.

### Table 3.2 · Evidence and assumptions in the collection scenarios

Four kinds of inputs and assumptions, annual intake in tonnes per unit.

| Basis | Input and interpretation |
|---|---|
| Measurements | Satellite detections, tree cover and terrain describe cells. Mapped roads give a proxy for access. |
| Literature estimate | State compartment totals imply 1.62 t/ha/year [7]. Local recoverable yield remains unknown. |
| Scenario choices | Pine fraction 0.60, access limits, budgets and annual intake of 90 or 2,000 t per unit set the scale of collection. |
| Computational assumptions | We restrict the search to 25 candidate sites, allow split loads and measure haul between road nodes. |

**Which inputs would you measure first?** Check local yield and route feasibility. A satellite can measure cover but cannot weigh recoverable litter.

### Table 4.1 · Chronological and spatial block design

Fit years and evaluation years per model, spatial groups in tiles.

| Component | Predictors or grouping | Outcome / purpose |
|---|---|---|
| Predictor baseline | 2019–2023 Sentinel-2 pre-peak and Dynamic World | Fit-period optical covariates, no holdout imagery |
| Biophysical fits | 2019–2023 historical covariates | Annual historical peak rate |
| History-model fits | 2019–2020 fire history + historical environmental features | 2021–2023 annualised peak labels |
| Historical spatial CV | 5 folds across 48 tiles of 10×10 km | Spatial validation with complete held-out groups |
| Frozen scoring and holdout | 2019–2023 fire history and frozen features | March 16–June 15 of 2024–2026 only |
| Paired spatial bootstrap | 1,000 tile resamples, 48 tree-dominated or 44 accessible tiles | Evaluation-only intervals on frozen paired quantities |

**Why do fitting periods differ?** History-based models need an earlier predictor window. Using the same dates for history and response would leak target information.

### Table 4.2 · Definitions and denominators for evaluation metrics

Rates per cell per year, rank metrics unitless and capture per domain fire-days.

| Metric | Definition / unit |
|---|---|
| Spearman ρ | Correlation between the ranks of predicted and observed rates, with average ranks for ties (dimensionless) |
| ROC-AUC | Probability that a positive cell outranks a negative cell, with half credit for ties (dimensionless) |
| Top-k capture | Share of observed fire-days in the highest-ranked ⌈ kN⌉ of N cells for a selected fraction k (%) |
| Density ratio | Share of domain fire-days divided by share of domain cells; ratio |
| Jaccard | Cells common to both plans divided by cells in either plan (%) |
| Circuity | Road distance divided by straight-line distance from the cell centre to the hub (dimensionless) |
| MIP gap | Difference between bound and incumbent divided by the absolute incumbent objective (%) |

**How can ranking and capture disagree?** Rank correlation uses the whole list. Capture cares only about the cells above the chosen cutoff.

### Table 4.3 · Verified local software and hardware

One recorded computing environment, units as shown.

| Component | Reported setup |
|---|---|
| CPU | Intel Core i5-1035G1 at 1.00 GHz |
| Environment | Ubuntu under WSL with system Python 3.12.3 and Python 3.13.14 for the verification runs |
| Predictive stack | scikit-learn 1.9.1 |
| Optimisation | SciPy 1.18.1 / HiGHS 1.12.0 |
| Road routing | OSMnx 2.2.0 and NetworkX 3.7 |
| Randomisation | Seed 42 for Random Forest and paired spatial bootstrap |

**Why record hardware?** A time-limited solver can stop with different solutions on different machines. Keep the bound with the plan.

### Table 5.1 · Land-cover masks and fire-days

12,588 core cells and 5,292 held-out peak cell-days. Full and peak totals count cell-days per stated period.

| Mask | Cells | Core % | 2019–23 full / peak | 2024–26 full / peak | Held-out peak share |
|---|---|---|---|---|---|
| All core cells | 12588 | 100.00% | 11171 / 8479 | 7035 / 5292 | 100.00% |
| Tree-Dominated Land | 10015 | 79.56% | 10111 / 7807 | 6204 / 4841 | 91.48% |
| Tree-Dominated Pine | 7225 | 57.40% | 7408 / 5661 | 4570 / 3493 | 66.01% |
| Tree-Dominated Pine Accessible | 3967 | 31.51% | 3427 / 2622 | 2072 / 1581 | 29.88% |
| Tree-Dominated Pine Inaccessible | 3258 | 25.88% | 3981 / 3039 | 2498 / 1912 | 36.13% |
| Dense-Canopy Forest | 5378 | 42.72% | 6747 / 5413 | 4060 / 3217 | 60.79% |
| Dense-Canopy Pine | 3713 | 29.50% | 4799 / 3802 | 2920 / 2267 | 42.84% |
| Dense-Canopy Pine Accessible | 1727 | 13.72% | 1891 / 1501 | 1130 / 865 | 16.35% |
| Dense-Canopy Pine Inaccessible | 1986 | 15.78% | 2908 / 2301 | 1790 / 1402 | 26.49% |

**Do the two forest branches sum to the district?** They overlap. Dense-Canopy Forest is a sensitivity definition and its counts cannot be added to Tree-Dominated Land.

### Table 5.2 · Seasonal rank associations on Tree-Dominated Land

10,015 Tree-Dominated Land cells. Spearman correlations are unitless.

| Predictor | 2019–23 off / peak ρ | 2024–26 off / peak ρ |
|---|---|---|
| South-facing area | 0.1573 / 0.0656 | 0.1318 / 0.0465 |
| Elevation | 0.0046 / 0.0825 | 0.0711 / 0.0555 |
| Slope | 0.0837 / 0.1672 | 0.0073 / 0.1558 |
| Road distance | 0.0800 / 0.1809 | 0.0658 / 0.1357 |
| Road or track distance | 0.0855 / 0.1891 | 0.0643 / 0.1401 |
| Winter NDMI | 0.0170 / 0.2887 | 0.0318 / 0.2207 |
| Winter NDVI | 0.0195 / 0.2638 | 0.0226 / 0.2098 |
| Tree probability | 0.0331 / 0.2783 | 0.0516 / 0.1997 |
| Tree cover | 0.0605 / 0.2728 | 0.0391 / 0.2075 |

**Why split peak and off-season?** The same terrain variable may have different associations across seasons. Off-season counts subtract peak from full-year counts.

### Table 5.3 · Variance inflation factors on Tree-Dominated Land (10,015 cells)

10,015 Tree-Dominated Land cells. VIF is dimensionless.

| Predictor | VIF |
|---|---|
| Elevation | 1.35 |
| Slope | 1.46 |
| South-facing area | 1.25 |
| Road distance | 1.35 |
| Tree cover | 4.14 |
| Tree probability | 9.37 |
| Built probability | 1.83 |
| Winter NDVI | 12.97 |
| Winter NDMI | 10.23 |

**What does a high variance inflation factor flag?** A predictor can be approximated by the others. Its adjusted coefficient may be unstable even if combined predictions remain useful.

### Table 5.4 · Road access by slope class on Tree-Dominated Pine (7,225 cells)

7,225 Tree-Dominated Pine cells. Density is days per cell relative to the core mean for the period.

| Road m | Slope ° | Cells | 2019–23 density | 2024–26 density |
|---|---|---|---|---|
| ≤500 | ≤30 | 3967 | 0.981 | 0.948 |
| ≤500 | >30 | 305 | 1.178 | 1.552 |
| >500 | ≤30 | 2330 | 1.331 | 1.235 |
| >500 | >30 | 623 | 1.687 | 1.921 |

**Why cross slope with road distance?** A nearby road does not guarantee a gentle approach. The cross-tab separates the two barriers.

### Table 5.5 · Adjusted coefficients per predictor SD (Poisson log-rate / logistic log-odds). Dense denotes Dense-Canopy Forest and TD denotes Tree-Dominated Land. We retained NDMI and omitted NDVI. Entries are point estimates without standard errors.

TD 10,015 and Dense 5,378 cells. Coefficients per predictor standard deviation, Poisson log-rate / logistic log-odds by period.

| Predictor | Dense 19–23 | Dense 24–26 | TD 19–23 | TD 24–26 |
|---|---|---|---|---|
| Built probability | -0.166 / -0.188 | -0.099 / -0.147 | -0.175 / -0.168 | -0.199 / -0.234 |
| Tree probability | -0.069 / -0.117 | -0.040 / -0.070 | 0.112 / 0.248 | -0.007 / 0.001 |
| Elevation | -0.049 / -0.186 | -0.066 / -0.113 | -0.025 / -0.132 | -0.041 / -0.085 |
| Elevation squared | -0.134 / -0.290 | -0.142 / -0.190 | -0.120 / -0.232 | -0.103 / -0.147 |
| Winter NDMI | 0.112 / 0.210 | 0.144 / 0.282 | 0.137 / 0.237 | 0.219 / 0.374 |
| Road distance | 0.082 / 0.197 | 0.057 / 0.053 | 0.072 / 0.159 | 0.036 / 0.036 |
| Slope | 0.070 / 0.162 | 0.124 / 0.169 | 0.095 / 0.179 | 0.139 / 0.185 |
| South-facing area | 0.090 / 0.189 | 0.070 / 0.100 | 0.129 / 0.236 | 0.113 / 0.165 |
| Tree cover | 0.093 / 0.145 | 0.064 / 0.035 | 0.096 / 0.074 | 0.080 / 0.052 |

**How is an adjusted coefficient different from a simple correlation?** It describes variation conditional on the other included predictors. Unmeasured factors can still distort it.

### Table 5.6 · Seasonal univariate ROC-AUC by forest definition. Post-monsoon 2026 covers October only. South is the south-facing area fraction.

Positive cells per season within TD 10,015 or Dense 5,378. AUC unitless.

| Season | Positive cells | South | NDMI | Tree cover | Tree prob. | Slope |
|---|---|---|---|---|---|---|
| Tree-Dominated Land |  |  |  |  |  |  |
| Post-monsoon | 295 | 0.679 | 0.619 | 0.608 | 0.617 | 0.540 |
| Winter / early spring | 861 | 0.604 | 0.493 | 0.509 | 0.519 | 0.500 |
| Peak pre-monsoon | 3764 | 0.526 | 0.626 | 0.618 | 0.615 | 0.587 |
| Dense-Canopy Forest |  |  |  |  |  |  |
| Post-monsoon | 211 | 0.709 | 0.554 | 0.564 | 0.522 | 0.524 |
| Winter / early spring | 498 | 0.628 | 0.458 | 0.493 | 0.463 | 0.484 |
| Peak pre-monsoon | 2427 | 0.526 | 0.577 | 0.565 | 0.549 | 0.569 |

**Why does the best single predictor change?** Seasonal moisture and exposure patterns differ. A marginal ranking from one season cannot stand in for a full multivariable model.

### Table 5.7 · Access thresholds applied to 7,225 Tree-Dominated Pine cells

7,225 pine candidates. Density relative to 5,292 days / 12,588 core cells.

| Road m | Slope ° | Cells | Peak days | Core density |
|---|---|---|---|---|
| 250 | 20 | 732 | 242 | 0.786 |
| 250 | 25 | 1783 | 599 | 0.799 |
| 250 | 30 | 2439 | 887 | 0.865 |
| 500 | 20 | 1152 | 404 | 0.834 |
| 500 | 25 | 2848 | 1014 | 0.847 |
| 500 | 30 | 3967 | 1581 | 0.948 |
| 1000 | 20 | 1550 | 565 | 0.867 |
| 1000 | 25 | 3924 | 1488 | 0.902 |
| 1000 | 30 | 5543 | 2326 | 0.998 |

**Why test nine screens?** The access cutoffs are assumptions. Changing road and slope limits tests how the size and exposure of the eligible pool move together.

### Table 5.8 · Model performance on the 2024–2026 holdout

TD 10,015 cells / 4,841 peak days or AP 3,967 / 1,581. Top shares use domain days.

| Domain | Family | Features | ρ | AUC | Top 10% | Top 20% |
|---|---|---|---|---|---|---|
| Tree-Dominated Land | HGB | 1b (bio) | 0.2844 | 0.6621 | 17.74% | 32.58% |
| Tree-Dominated Land | HGB | 2 (full) | 0.2841 | 0.6612 | 18.63% | 32.99% |
| Tree-Dominated Land | Poisson GLM | 1b (bio) | 0.2781 | 0.6586 | 18.16% | 32.16% |
| Tree-Dominated Land | Poisson GLM | 2 (full) | 0.2888 | 0.6641 | 18.49% | 33.67% |
| Tree-Dominated Land | Random forest | 1b (bio) | 0.2922 | 0.6666 | 18.05% | 33.36% |
| Tree-Dominated Land | Random forest | 2 (full) | 0.2918 | 0.6660 | 18.36% | 33.15% |
| Accessible Pine | HGB | 1b (bio) | 0.2334 | 0.6392 | 15.56% | 31.12% |
| Accessible Pine | HGB | 2 (full) | 0.2413 | 0.6446 | 17.46% | 32.45% |
| Accessible Pine | Poisson GLM | 1b (bio) | 0.2352 | 0.6403 | 15.62% | 31.18% |
| Accessible Pine | Poisson GLM | 2 (full) | 0.2483 | 0.6479 | 16.64% | 32.26% |
| Accessible Pine | Random forest | 1b (bio) | 0.2385 | 0.6426 | 16.32% | 32.07% |
| Accessible Pine | Random forest | 2 (full) | 0.2446 | 0.6467 | 17.65% | 32.45% |

**Why compare within a domain?** Removing difficult locations changes the evaluation population. Domain shifts can change performance even with unchanged scores.

### Table 5.9 · Paired 95% spatial block-bootstrap intervals

1,000 paired tile draws. Differences in stated metric units, days are held-out cell-days.

| Domain | Contrast | Metric | Point | 95% CI |
|---|---|---|---|---|
| Tree-Dominated Land | 1b vs 1a | Δ Spearman ρ | 0.0042 | [-0.0008, 0.0091] |
| Tree-Dominated Land | 1b vs 1a | Δ ROC-AUC | 0.0024 | [-0.0006, 0.0054] |
| Accessible Pine | 2 vs terrain | Δ Spearman ρ | 0.1282 | [0.0962, 0.1630] |
| Accessible Pine | 2 vs terrain | Δ ROC-AUC | 0.0792 | [0.0602, 0.0991] |
| Accessible Pine | 2 vs fire history | Δ Spearman ρ | 0.0579 | [0.0286, 0.0885] |
| Accessible Pine | 2 vs fire history | Δ ROC-AUC | 0.0449 | [0.0285, 0.0621] |
| Accessible Pine | 1b vs 1a | Δ Spearman ρ | 0.0070 | [-0.0028, 0.0171] |
| Accessible Pine | 1b vs 1a | Δ ROC-AUC | 0.0039 | [-0.0022, 0.0101] |
| Tree-Dominated Land | 2 vs 1b | Δ Spearman ρ | -0.0004 | [-0.0138, 0.0110] |
| Tree-Dominated Land | 2 vs 1b | Δ ROC-AUC | -0.0009 | [-0.0086, 0.0058] |
| Accessible Pine | 2 vs 1b | Δ Spearman ρ | 0.0079 | [-0.0091, 0.0252] |
| Accessible Pine | 2 vs 1b | Δ ROC-AUC | 0.0054 | [-0.0052, 0.0162] |
| Accessible Pine | 2 vs B1 (5 hubs) | Δ fire-days | 70.0 | [-21.1, 163.0] |

**What does an interval straddling zero allow?** A reversal in direction under spatial resampling. It does not prove identical performance or measure treatment effects.

### Table 5.10 · Feature attribution (permutation Spearman drop / mean absolute SHAP on log-rate scale)

Permutation drop in rank correlation and mean absolute log-rate contribution. SHAP sample 1,000 cells per model.

| Predictor | Model 1b | Model 2 |
|---|---|---|
| Built probability | 0.0475 / 0.1964 | 0.0560 / 0.2184 |
| Shrub probability | 0.0209 / 0.1039 | 0.0175 / 0.0997 |
| Tree probability | 0.0506 / 0.1389 | 0.0394 / 0.0977 |
| Elevation | 0.0247 / 0.1009 | 0.0156 / 0.1075 |
| Winter NDMI | 0.0926 / 0.1850 | 0.0707 / 0.1513 |
| Years with peak detections | –- | 0.0000 / 0.0000 |
| Annual peak fire-days | –- | 0.0017 / 0.0252 |
| Peak radiative power sum | –- | 0.0062 / 0.0444 |
| Road distance | 0.0025 / 0.0439 | 0.0049 / 0.0548 |
| Slope | 0.0079 / 0.0829 | 0.0131 / 0.1040 |
| South-facing area | 0.0171 / 0.0916 | 0.0085 / 0.0612 |
| Tree cover | 0.0130 / 0.0718 | 0.0195 / 0.0718 |

**Why report two importance scales?** One measures damage to the ranking after shuffling. The other summarises contribution sizes to fitted predictions.

### Table 5.11 · Equal-area greedy capture (% of 1,581 fire-days). Biomass ranks cells by tree cover alone. B1 maximises supply under the budget and any applicable hub constraints.

3,967 eligible cells. Capture per 1,581 eligible peak days, area per eligible cells.

| Area % | Random | Biomass | Terrain | Fire history | Model 1b | Model 2 | Oracle |
|---|---|---|---|---|---|---|---|
| 5 | 5.02% | 7.03% | 6.64% | 8.48% | 7.08% | 9.11% | 28.15% |
| 10 | 10.01% | 13.66% | 13.47% | 15.25% | 15.56% | 17.46% | 44.02% |
| 15 | 15.02% | 21.95% | 19.67% | 22.06% | 23.85% | 25.11% | 56.61% |
| 20 | 20.02% | 28.43% | 26.12% | 28.17% | 31.12% | 32.45% | 69.13% |
| 25 | 25.01% | 35.42% | 31.75% | 34.26% | 37.44% | 38.52% | 81.66% |
| 30 | 30.02% | 40.54% | 38.33% | 40.38% | 44.02% | 44.21% | 94.24% |

**How many cells make the top fifth?** Round 793.4 up to 794. Model 2 reaches 513 days while a hindsight selection reaches 1,093.

### Table 5.12 · Policy zones as shares of 5,292 core fire-days. The Dense-Canopy Forest sensitivity check covers only the four pine-belt zones.

Zone shares per 5,292 core days, density against 5,292 / 12,588 days per cell.

| Zone | Cells | Fire-days | Core share | Density ratio |
|---|---|---|---|---|
| Tree-Dominated Land |  |  |  |  |
| 1. High-Risk Accessible Pine | 303 | 211 | 3.99% | 1.656 |
| 2. High-Risk Inaccessible Pine | 1142 | 987 | 18.65% | 2.056 |
| 3. Lower-Risk Accessible Pine | 3664 | 1370 | 25.89% | 0.889 |
| 4. Lower-Risk Inaccessible Pine | 2116 | 925 | 17.48% | 1.040 |
| 5. Outside the pine elevation band | 2790 | 1348 | 25.47% | 1.149 |
| 6. Outside Tree-Dominated Land | 2573 | 451 | 8.52% | 0.417 |
| Dense-Canopy Forest |  |  |  |  |
| 1. High-Risk Accessible Pine | 63 | 51 | 0.96% | 1.926 |
| 2. High-Risk Inaccessible Pine | 680 | 635 | 12.00% | 2.221 |
| 3. Lower-Risk Accessible Pine | 1664 | 814 | 15.38% | 1.164 |
| 4. Lower-Risk Inaccessible Pine | 1306 | 767 | 14.49% | 1.397 |

**Why does high risk fail to imply high reach?** The highest pine fifth is defined before the access test. Only 303 of its 1,445 primary cells pass.

### Table 5.13 · Baseline fragmentation

Patch counts per named selection. Singleton share per selected cells. Max in cells.

| Selection | Adjacency | Cells | Patches | Singleton % | Max cells |
|---|---|---|---|---|---|
| Zone 1 | Rook (4-neighbour) | 303 | 221 | 55.45% | 6 |
| Zone 1 | Queen (8-neighbour) | 303 | 191 | 44.22% | 9 |
| Greedy Top-20% Accessible Pine | Rook (4-neighbour) | 794 | 419 | 38.04% | 31 |
| Greedy Top-20% Accessible Pine | Queen (8-neighbour) | 794 | 323 | 25.82% | 42 |

**What changes with diagonal neighbours?** Queen adjacency also joins corner contacts. Patches may merge even though selected sites stay fixed.

### Table 5.14 · Clearing strategies and hindsight benchmark (observed fire-days)

Cost cap per all 3,967 eligible cells at Medium cost. Days per 1,581 eligible, random mean over 200 orders.

| Budget % | Random | B1 | Terrain | Greedy | Model 2 | Model 1b | Oracle |
|---|---|---|---|---|---|---|---|
| 5 | 79.30 | 120 | 89 | 133 | 139 | 109 | 446 |
| 10 | 159.16 | 220 | 184 | 258 | 267 | 240 | 712 |
| 15 | 237.87 | 333 | 280 | 378 | 387 | 365 | 925 |
| 20 | 318.12 | 447 | 379 | 494 | 473 | 465 | 1125 |

**Why are random counts fractional?** Each feasible draw covers whole days. Averaging over permutations can give a decimal.

### Table 5.15 · Model 2 clearing overlap (Jaccard)

Cell intersections divided by unions with the Model 2 clearing set at each cap.

| Budget % | B1 | Greedy | Terrain |
|---|---|---|---|
| 5 | 7.05% | 45.21% | 5.74% |
| 10 | 19.34% | 56.38% | 12.41% |
| 15 | 24.04% | 67.20% | 16.05% |
| 20 | 30.27% | 74.20% | 19.95% |

**Can similar coverage hide different maps?** Yes. Equal totals can come from disjoint locations. Jaccard measures common membership.

### Table 5.16 · Normalised cost sensitivity (observed fire-days)

Cost cap per full eligible cost in each regime. Captured days per 1,581 eligible.

| Cost regime | Budget % | B1 | Terrain | Greedy | Model 2 | Oracle |
|---|---|---|---|---|---|---|
| Low | 10 | 215 | 191 | 266 | 281 | 705 |
| Low | 20 | 427 | 380 | 499 | 486 | 1113 |
| Medium | 10 | 220 | 184 | 258 | 267 | 712 |
| Medium | 20 | 447 | 379 | 494 | 473 | 1125 |
| High | 10 | 229 | 185 | 252 | 259 | 721 |
| High | 20 | 444 | 381 | 486 | 485 | 1140 |

**Does switching cost regimes keep the same absolute cap?** No. A percentage uses a newly calculated total cost in each regime.

### Table 5.17 · Contiguity sensitivity

3,967 candidates, days per 1,581, singleton per selected cells, gap per absolute feasible objective.

| Budget % | m | Cells | Patches | Singleton % | Observed days | Gap |
|---|---|---|---|---|---|---|
| 10 | 0.0 | 393 | 249 | 47.33% | 267 | 0.00% |
| 10 | 0.05 | 394 | 212 | 38.07% | 280 | 0.12% |
| 10 | 0.15 | 394 | 151 | 22.59% | 269 | 0.12% |
| 10 | 0.3 | 395 | 86 | 7.09% | 264 | 0.24% |
| 10 | 0.5 | 399 | 45 | 2.26% | 263 | 0.13% |
| 20 | 0.0 | 781 | 404 | 37.13% | 473 | 0.00% |
| 20 | 0.05 | 781 | 348 | 28.94% | 471 | 0.09% |
| 20 | 0.15 | 785 | 254 | 17.83% | 473 | 0.05% |
| 20 | 0.3 | 794 | 144 | 5.92% | 480 | 0.09% |
| 20 | 0.5 | 806 | 63 | 1.12% | 462 | 0.04% |

**Does more clustering always improve coverage?** At 20% cost the most clustered listed plan covers fewer observed days than the highlighted intermediate choice.

### Table 5.18 · Routing diagnostics

n gives the count of pairs or offsets. Distances in km, circuity unitless.

| Measure | n | Median | Mean | P90 | Max |
|---|---|---|---|---|---|
| Road circuity (road / straight) | 99069 | 2.35 | 2.56 | 3.39 | 36.56 |
| Nearest hub road distance (km) | 3967 | 11.64 | 13.31 | 25.32 | 46.72 |
| Centroid-to-node snap offset (km) | 3967 | 0.79 | 0.95 | 1.81 | 5.50 |

**Why remove very short pairs from circuity?** A tiny straight-line denominator can produce an enormous ratio from a modest detour.

### Table 5.19 · Seven small units with a combined intake limit of 630 t/year and a 10% budget. Days count observed peak fire-days in selected cells.

7 × 90 t/year, 10% cost cap. Core per 5,292 days, spend per cap, intake per 630 t/year, gap per absolute objective.

| Plan | Cells | t/yr | Haul (km) | Days | Core | Gap | Spend | Intake |
|---|---|---|---|---|---|---|---|---|
| B1 | 27 | 629.99 | 7.86 | 9 | 0.17% | 0.01% | 6.98% | 100.00% |
| Terrain | 47 | 629.92 | 22.90 | 24 | 0.45% | 0.04% | 14.88% | 99.99% |
| Model 2 | 39 | 629.61 | 25.52 | 24 | 0.45% | 0.08% | 12.90% | 99.94% |
| Oracle | 37 | 629.99 | 22.07 | 106 | 2.00% | 0.00% | 11.96% | 100.00% |

**What binds for small units?** The plants can fill while most budget remains. Additional spending alone cannot create intake capacity.

### Table 5.20 · Regional plans with 2,000 t/year per hub and Medium clearing costs.

2,000 t/year per hub. Spend per scenario cap, intake per total capacity, core per 5,292 days, gap per absolute objective.

| Plan | Cells | t/yr | Haul (km) | Days | Core | Gap | Spend | Intake |
|---|---|---|---|---|---|---|---|---|
| 3 hubs, 10% budget |  |  |  |  |  |  |  |  |
| B1 | 261 | 5998.52 | 7.97 | 117 | 2.21% | 0.02% | 68.37% | 99.98% |
| Terrain | 345 | 5997.96 | 14.18 | 119 | 2.25% | 0.04% | 99.97% | 99.97% |
| Model 2 | 293 | 5984.25 | 22.22 | 184 | 3.48% | 0.21% | 99.83% | 99.74% |
| Model 1b | 271 | 5987.21 | 27.27 | 155 | 2.93% | 0.19% | 99.79% | 99.79% |
| Oracle | 320 | 5997.66 | 19.93 | 560 | 10.58% | 0.15% | 99.67% | 99.96% |
| 5 hubs, 15% budget |  |  |  |  |  |  |  |  |
| B1 | 442 | 9988.33 | 8.61 | 216 | 4.08% | 0.12% | 79.25% | 99.88% |
| Terrain | 534 | 9989.80 | 11.32 | 231 | 4.37% | 0.10% | 99.90% | 99.90% |
| Model 2 | 462 | 9989.85 | 17.88 | 286 | 5.40% | 0.42% | 99.84% | 99.90% |
| Model 1b | 446 | 9972.45 | 18.89 | 277 | 5.23% | 0.23% | 99.78% | 99.72% |
| Oracle | 491 | 9383.92 | 17.97 | 776 | 14.66% | 0.05% | 99.92% | 93.84% |
| 7 hubs, 20% budget |  |  |  |  |  |  |  |  |
| B1 | 630 | 13999.63 | 9.93 | 285 | 5.39% | 0.08% | 87.85% | 100.00% |
| Terrain | 713 | 13344.26 | 10.79 | 283 | 5.35% | 0.02% | 99.98% | 95.32% |
| Model 2 | 642 | 13993.78 | 14.93 | 392 | 7.41% | 0.06% | 99.95% | 99.96% |
| Model 1b | 622 | 13972.88 | 16.22 | 374 | 7.07% | 0.22% | 99.97% | 99.81% |
| Oracle | 678 | 13135.96 | 14.89 | 966 | 18.25% | 0.08% | 99.88% | 93.83% |

**Do these scenarios isolate hub count?** Hub count, capacity and budget change together. The difference reflects the whole scenario.

### Table 5.21 · Five hubs, 15% budget and 10,000 t/year. One input varies at a time.

5 hubs, 10,000 t/year and 15% cost cap. Core per 5,292 days, spend per cap, intake per capacity, gap per absolute objective.

| Plan | Cells | t/yr | Haul (km) | Days | Core | Gap | Spend | Intake |
|---|---|---|---|---|---|---|---|---|
| Baseline (f_pine=0.60, γ=0.40) |  |  |  |  |  |  |  |  |
| B1 | 442 | 9988.33 | 8.61 | 216 | 4.08% | 0.12% | 79.25% | 99.88% |
| Model 2 | 462 | 9989.85 | 17.88 | 286 | 5.40% | 0.42% | 99.84% | 99.90% |
| Pine fraction 0.40 |  |  |  |  |  |  |  |  |
| B1 | 554 | 8320.29 | 8.83 | 271 | 5.12% | 0.03% | 100.00% | 83.20% |
| Model 2 | 480 | 7066.36 | 15.37 | 295 | 5.57% | 0.15% | 99.87% | 70.66% |
| Pine fraction 0.80 |  |  |  |  |  |  |  |  |
| B1 | 330 | 9999.93 | 7.42 | 163 | 3.08% | 0.00% | 57.10% | 100.00% |
| Model 2 | 385 | 9977.97 | 27.46 | 247 | 4.67% | 0.21% | 91.80% | 99.78% |
| Haul weight 0.20 |  |  |  |  |  |  |  |  |
| B1 | 438 | 9999.99 | 10.50 | 220 | 4.16% | 0.07% | 73.40% | 100.00% |
| Model 2 | 487 | 9988.84 | 24.94 | 314 | 5.93% | 0.23% | 99.86% | 99.89% |
| Haul weight 0.80 |  |  |  |  |  |  |  |  |
| B1 | 453 | 9994.06 | 6.20 | 219 | 4.14% | 0.06% | 86.36% | 99.94% |
| Model 2 | 436 | 9369.15 | 11.90 | 301 | 5.69% | 0.19% | 99.77% | 93.69% |

**What does changing the pine fraction affect?** It scales tonnes against capacity. A common multiplier cancels out of biomass divided by mean biomass in the haul formula.

### Table 5.22 · All plans opened five hubs. Haul is the tonne-weighted mean road distance in km. m is the adjacency multiplier. At m=0.15 and 0.30, λ is 0.02131 and 0.04262 respectively. Single gives the share of isolated cells, Max the largest patch in cells and Edges the shared cell boundaries.

5 hubs, haul in km per tonne weighted by mass. Single per selected cells, spend per 15% cap, intake per 10,000 t/year.

| Plan | m | Cells | t/yr | Haul | Patches | Single | Max | Edges | Spend | Intake |
|---|---|---|---|---|---|---|---|---|---|---|
| B1 | 0.0 | 442 | 9988.33 | 8.61 | 135 | 16.52% | 37 | 356 | 79.25% | 99.88% |
| Model 2 | 0.0 | 462 | 9989.85 | 17.88 | 264 | 42.42% | 42 | 215 | 99.84% | 99.90% |
| Joint Model 2 | 0.15 | 468 | 9963.27 | 17.10 | 171 | 21.37% | 66 | 361 | 99.66% | 99.63% |
| Joint Model 2 | 0.3 | 483 | 9999.26 | 15.89 | 89 | 7.45% | 85 | 529 | 99.82% | 99.99% |

**What do edges add to patch count?** Edges measure shared sides within patches. Two plans with equal patch counts can have different internal compactness.

### Table 5.23 · Joint model observed exposure and feasible solution certificates

Eligible per 1,581 days and core per 5,292. Gap per absolute feasible objective.

| Plan | m | Fire-days | Eligible % | Core % | Incumbent / gap |
|---|---|---|---|---|---|
| B1 | 0.0 | 216 | 13.66% | 4.08% | Original / 0.12% |
| Model 2 | 0.0 | 286 | 18.09% | 5.40% | Original / 0.42% |
| Joint Model 2 | 0.15 | 281 | 17.77% | 5.31% | Fixed hubs / 0.83% |
| Joint Model 2 | 0.3 | 293 | 18.53% | 5.54% | Joint / 0.41% |

**Why are there two percentages for one count?** The denominator changes from reachable pine exposure to district core exposure. Both use the same selected days.

### Table 5.24 · Peak fire-days over three seasons. Eligible fractions give Accessible Pine cells and days out of each row. Focus rows are subsets.

Cells and three-season fire-days per window or focus subset shown. Expected counts sum predictions over each subset.

| Window | Eligible cells | Eligible days | Expected days | Cells with fire |
|---|---|---|---|---|
| Northern | 2/120 | 6/171 | 110.87 | 98/120 |
| Northern focus | 0/94 | 0/148 | 96.74 | 81/94 |
| Western | 55/106 | 39/73 | 48.45 | 55/106 |
| Western focus | 44/83 | 33/58 | 32.99 | 44/83 |

**Why avoid extrapolating from these examples?** Their selection used later outcomes. They help explain mechanisms but cannot estimate district-wide error frequency.

### Table 5.25 · Historical spatial and random CV (pooled Spearman correlation)

Pooled historical rank correlations over five folds by outcome period and domain, unitless.

| Domain | Model | Outcome period | Spatial | Random | Random minus spatial |
|---|---|---|---|---|---|
| Tree-Dominated Land | Fire history | 2021–2023 | 0.1379 | 0.1379 | 0.0000 |
| Tree-Dominated Pine | Fire history | 2021–2023 | 0.1266 | 0.1266 | 0.0000 |
| Accessible Pine | Fire history | 2021–2023 | 0.1053 | 0.1053 | 0.0000 |
| Tree-Dominated Land | Terrain | 2019–2023 | 0.1522 | 0.2042 | 0.0519 |
| Tree-Dominated Pine | Terrain | 2019–2023 | 0.1443 | 0.1898 | 0.0455 |
| Accessible Pine | Terrain | 2019–2023 | 0.1109 | 0.1444 | 0.0336 |
| Tree-Dominated Land | Model 1a (No NDMI) | 2019–2023 | 0.3638 | 0.3889 | 0.0251 |
| Tree-Dominated Pine | Model 1a (No NDMI) | 2019–2023 | 0.3478 | 0.3660 | 0.0183 |
| Accessible Pine | Model 1a (No NDMI) | 2019–2023 | 0.2840 | 0.3002 | 0.0161 |
| Tree-Dominated Land | Model 1b (+ NDMI) | 2019–2023 | 0.3685 | 0.3950 | 0.0266 |
| Tree-Dominated Pine | Model 1b (+ NDMI) | 2019–2023 | 0.3561 | 0.3762 | 0.0201 |
| Accessible Pine | Model 1b (+ NDMI) | 2019–2023 | 0.2951 | 0.3126 | 0.0175 |
| Tree-Dominated Land | Model 2 | 2021–2023 | 0.2974 | 0.3199 | 0.0225 |
| Tree-Dominated Pine | Model 2 | 2021–2023 | 0.2781 | 0.2918 | 0.0137 |
| Accessible Pine | Model 2 | 2021–2023 | 0.2163 | 0.2346 | 0.0183 |

**What does random minus spatial measure?** How much the apparent rank skill changes when mixing neighbours across folds instead of holding out whole tiles.

### Table 5.26 · Peak fire-days, 2024–2026. TD denotes Tree-Dominated Land and AP denotes Accessible Pine. O/E divides the observed count by the prediction. D is mean Poisson deviance per cell.

2024–26 peak days over listed cells. O/E per expected days, a intercept, b slope and D mean Poisson deviance.

| Domain | Model | Cells | Expected | Observed | O/E | a | b | D |
|---|---|---|---|---|---|---|---|---|
| TD | 1b | 10,015 | 4,684.82 | 4,841 | 1.033 | -0.082 | 0.824 | 0.9393 |
| TD | 2 | 10,015 | 5,259.10 | 4,841 | 0.920 | -0.173 | 0.831 | 0.9407 |
| AP | 1b | 3,967 | 1,551.28 | 1,581 | 1.019 | -0.139 | 0.815 | 0.9014 |
| AP | 2 | 3,967 | 1,690.54 | 1,581 | 0.935 | -0.154 | 0.885 | 0.8942 |

**How can O/E be near one and calibration still poor?** Errors in different risk groups can cancel. Check slope and the decile plot.

### Table 5.27 · Medium clearing at 20% of cost, with no adjacency reward. Counts cover three peaks. The first three rows partition the union of the plans. Error is observed minus predicted fire-days.

20% Medium cap. Predicted and observed three-season days per named set. Error = observed minus predicted.

| Selection | Cells | Cost units/cell | Predicted | Observed | Error |
|---|---|---|---|---|---|
| Both | 653 | 1.64 | 482.19 | 420 | -62.19 |
| Greedy only | 99 | 1.82 | 62.89 | 74 | +11.11 |
| Knapsack only | 128 | 1.41 | 70.78 | 53 | -17.78 |
| Greedy | 752 | 1.67 | 545.08 | 494 | -51.08 |
| Knapsack | 781 | 1.60 | 552.98 | 473 | -79.98 |

**Why remove shared cells when explaining the difference?** The same forecast errors appear on both sides and cancel. Only the exchanged groups determine the difference.

### Table 5.28 · Model 2 across all 3,967 Accessible Pine cells. The interval estimates mean error in fire-days per cell. Costs increase from the first fifth to the last.

3,967 eligible cells grouped by increasing cost. Error in three-season days per cell.

| Cost fifth | Cells | Predicted days | Observed days | Error/cell | 95% interval |
|---|---|---|---|---|---|
| 1 | 794 | 264.97 | 258 | -0.0088 | [-0.0648, 0.0561] |
| 2 | 793 | 318.96 | 277 | -0.0529 | [-0.1045, 0.0001] |
| 3 | 793 | 336.55 | 320 | -0.0209 | [-0.0664, 0.0259] |
| 4 | 793 | 351.75 | 320 | -0.0400 | [-0.0748, -0.0055] |
| 5 | 794 | 418.32 | 406 | -0.0155 | [-0.0775, 0.0445] |

**Does the exchange prove a general cost bias?** No. Look across all cost groups and their intervals before generalising from the two small exchanged sets.

### Table A.1 · Best feasible plans under equal relative penalties. Cells are out of 3,967 and observed peak fire-days out of 1,581. Haul is tonne-weighted.

Equal relative penalties, five hubs. Cost in normalised units, haul in km and selected days per 1,581.

| Plan | Cells | t/yr | Clearing units | Haul units | Total units | km | Fire-days |
|---|---|---|---|---|---|---|---|
| B1 | 443 | 9,999.94 | 653.52 | 84.85 | 738.37 | 8.02 | 208 |
| Model 2 | 463 | 9,998.47 | 751.34 | 188.75 | 940.08 | 17.85 | 286 |

**Why keep refined plans separate?** They test a different penalty specification. The original five-hub comparison retains its own selected cells.

### Table A.2 · Feasible objectives and global bounds. The first four pairs maximise annual benefit less the cost penalty. The last pair minimises cost units at the stated benefit floors. Gaps use the absolute feasible objective as denominator.

Five hubs. Objective in penalised annual benefit or cost units for floor tests. Gap per absolute feasible objective.

| Test | Plan | ε/v̄ | Objective | Bound | Gap |
|---|---|---|---|---|---|
| Original weight | B1 | 5.289×10^-4 | 9992.5596 | 9992.6173 | 0.0006% |
| Original weight | Model 2 | 10^-5 | 113.3353 | 113.6822 | 0.3061% |
| Equal weight | B1 | 10^-5 | 9999.8037 | 10000.0000 | 0.0020% |
| Equal weight | Model 2 | 10^-5 | 113.3353 | 113.6822 | 0.3061% |
| One tenth | B1 | 5.289×10^-5 | 9999.2049 | 10000.0000 | 0.0080% |
| One tenth | Model 2 | 10^-6 | 113.3365 | 113.6834 | 0.3061% |
| Benefit only | B1 | 0 | 9999.9433 | 10000.0000 | 0.0006% |
| Benefit only | Model 2 | 0 | 113.3366 | 113.6836 | 0.3061% |
| Minimum cost | B1 | –- | 738.3711 | 737.2334 | 0.1541% |
| Minimum cost | Model 2 | –- | 940.0848 | 838.6984 | 10.7848% |

**What changes when a benefit floor is imposed?** Minimise cost subject to retaining sufficient benefit. This asks a different question from maximising penalised benefit.

### Figure 3.1 · From the district grid to collection plans. The 2024–2026 fire records were withheld from forecast fitting.

Four stages from observations to plans.

![Figure 3.1](../assets/v51_architecture.png)

**Where do the held-out fire records enter?** Use them to evaluate frozen scores and selections. The oracle deliberately uses them as a hindsight reference.

### Figure 5.1 · Mean absolute TreeSHAP values on the log fire-day rate scale for 1,000 cells per model. Only Model 2 uses fire history. Years with peak detections contributed zero in that model.

1,000 cells per model, absolute SHAP in log-rate units.

![Figure 5.1](../assets/v53_shap.png)

**Can a large bar tell the direction of effect?** Absolute values remove direction. A large bar shows predictive contribution magnitude.

### Figure 5.2 · Equal-area coverage of 1,581 observed peak fire-days in Accessible Pine.

Area per 3,967 eligible cells and coverage per 1,581 days.

![Figure 5.2](../assets/v51_curves.png)

**What does a steeper early curve mean?** More recorded days fall in the first few selected cells. These curves ignore differences in clearing cost.

### Figure 5.3 · Three-season totals per cell on Tree-Dominated Land. Expected counts equal three times the annual rate. Grey marks other core cells.

Three-season days per cell across 10,015 Tree-Dominated Land cells.

![Figure 5.3](../assets/v51_map.png)

**Why is one panel smoother?** Predictions are expected counts. Realised integer counts can vary sharply even between similar neighbours.

### Figure 5.4 · High denotes the top fifth of the pine belt. Eligibility requires the road and slope limits. Grey marks other core cells.

7,225 primary pine cells, top fifth before access.

![Figure 5.4](../assets/v51_zones.png)

**Which colours matter for feasibility?** Separate high-ranked eligible cells from high-ranked inaccessible cells. Grey is background outside the pine comparison.

### Figure 5.5 · Observed fire-days by budget (A) and estimated supply (B). Panels C and D label each Model 2 plan with its adjacency multiplier m. Supply is in thousands of tonnes per year in B and tonnes per year in C and D.

Clearing caps per full eligible cost, tonnes per year and observed days per 1,581.

![Figure 5.5](../assets/v53_trade.png)

**What do the labels in panels C and D encode?** They give the multiplier m. Multiply by mean eligible rate to obtain the actual reward per shared edge.

### Figure 5.6 · At the 20% cap, B1 and Model 2 share 379 cells (left). Model 2 with m=0 and m=0.15 shares 675 cells (right). Counts in parentheses refer to each colour separately.

20% clearing cap, intersections and exclusive groups in cells.

![Figure 5.6](../assets/v51_diff.png)

**Why compare the two panels?** The first changes objectives. The second keeps the Model 2 objective and changes its neighbourhood incentive.

### Figure 5.7 · Triangles mark hubs with loads in t/year. Each coloured square identifies the hub receiving the largest share of that cell’s supply. Colours follow hub IDs across panels. Grey shows other core cells.

Five hubs per plan. Squares are selected cells and loads are tonnes per year.

![Figure 5.7](../assets/v52_hubs.png)

**Does a colour identify an exclusive route?** It identifies the largest recipient. Some cells split their supply across hubs.

### Figure 5.8 · Shares of 5,292 core fire-days. Domain ceilings assume selection of every cell. Ranked subsets overlap these domains. For clearing alone we chose the positive multiplier with the highest observed coverage at the 20% cap (0.30, 480 days). This exploratory choice is separate from the joint five-hub example. Hub bars use the original Model 2 plans without adjacency rewards.

All shares per 5,292 core peak days.

![Figure 5.8](../assets/v51_shares.png)

**Why avoid adding the bars?** They describe overlapping populations and alternative plans. The eligible ceiling already includes the selected cells.

### Figure 5.9 · Each symbol marks a 500 m cell with a peak detection in 2024–2026. Blank squares fall outside Tree-Dominated Land. North is up.

Two outcome-selected windows. Symbols denote cells with peak detections.

![Figure 5.9](../assets/v51_cases.png)

**How can a blank square be misread?** It is outside Tree-Dominated Land. Do not treat it as a verified zero.

### Figure 5.10 · Each point represents a risk decile over three seasons. Points below the dashed line indicate overprediction.

Three-season days by predicted risk decile within each evaluation domain.

![Figure 5.10](../assets/v52_calibration.png)

**What does a point below the diagonal mean?** The observed value is lower than predicted for that group, indicating overprediction.

## Sources

1. H. Bargali, D. Bhatt, R. C. Sundriyal, V. P. Uniyal, A. Pandey, and R. Ranjan, “Effect of forest fire on tree diversity and regeneration in the forests of Uttarakhand, Western Himalaya, India,” Frontiers in Forests and Global Change, vol. 6, art. 1198143, 2023, doi:10.3389/ffgc.2023.1198143. [Source](https://doi.org/10.3389/ffgc.2023.1198143)

2. H. Bargali, A. Pandey, D. Bhatt, and R. C. Sundriyal, “Loss of carbon stock in the forests of Uttarakhand due to unprecedented seasonal forest fires,” Frontiers in Forests and Global Change, vol. 7, art. 1352265, 2024, doi:10.3389/ffgc.2024.1352265. [Source](https://doi.org/10.3389/ffgc.2024.1352265)

3. G. Boeing, “OSMnx: New methods for acquiring, constructing, analyzing, and visualizing complex street networks,” Computers, Environment and Urban Systems, vol. 65, pp. 126–139, 2017, doi:10.1016/j.compenvurbsys.2017.05.004. [Source](https://doi.org/10.1016/j.compenvurbsys.2017.05.004)

4. C. F. Brown et al., “Dynamic World, near real-time global 10 m land use land cover mapping,” Scientific Data, vol. 9, art. 251, 2022, doi:10.1038/s41597-022-01307-4. [Source](https://doi.org/10.1038/s41597-022-01307-4)

5. T. G. Farr et al., “The Shuttle Radar Topography Mission,” Reviews of Geophysics, vol. 45, no. 2, art. RG2004, 2007, doi:10.1029/2005RG000183. [Source](https://doi.org/10.1029/2005RG000183)

6. Garhwal Post, “Forest Dept to establish 7 new pirul briquette units for prevention of forest fires,” Jan. 2025. [Online]. Available: [Source](https://garhwalpost.in/forest-dept-to-establish-7-new-pirul-briquette-units-for-prevention-of-forest-fires/)

7. G. Gawande, A. Halba, and P. Arora, “Optimization of decentralized pine needle-to-electricity supply chain for Almora District of Uttarakhand, India,” Computer Aided Chemical Engineering, vol. 52, pp. 3375–3380, 2023, doi:10.1016/B978-0-443-15274-0.50538-2. [Source](https://doi.org/10.1016/B978-0-443-15274-0.50538-2)

8. B. Ghale, S. Mamgain, and A. Roy, “Assessing forest fire susceptibility in the Hindu Kush Himalaya: Implications for biodiversity and carbon stock,” Journal of Geomatics, vol. 20, no. 1, pp. 61–71, 2026, doi:10.58825/jog.2026.20.1.275. [Source](https://doi.org/10.58825/jog.2026.20.1.275)

9. N. Gorelick, M. Hancher, M. Dixon, S. Ilyushchenko, D. Thau, and R. Moore, “Google Earth Engine: Planetary-scale geospatial analysis for everyone,” Remote Sensing of Environment, vol. 202, pp. 18–27, 2017, doi:10.1016/j.rse.2017.06.031. [Source](https://doi.org/10.1016/j.rse.2017.06.031)

10. A. Halba and P. Arora, “Pine needle gasification-based electricity production: Understanding the effect of supply chain,” Environmental Science and Pollution Research, vol. 32, no. 48, pp. 27786–27804, 2025, doi:10.1007/s11356-024-33592-4. [Source](https://doi.org/10.1007/s11356-024-33592-4)

11. Q. Huangfu and J. A. J. Hall, “Parallelizing the dual revised simplex method,” Mathematical Programming Computation, vol. 10, no. 1, pp. 119–142, 2018, doi:10.1007/s12532-017-0130-5. [Source](https://doi.org/10.1007/s12532-017-0130-5)

12. A. V. Mukundan, M. Murmu, C. M. Bhatt, and A. Roy, “Uttarakhand forest fire activities and burned area assessment 2026,” Sudoor Manthan, IIRS Science Portal, vol. 3, no. 2, 2 Jun. 2026. [Online]. Available: [Source](https://science.iirs.gov.in/uttarakhand-forest-fire-activities-and-burned-area-assessment-2026/)

13. S. M. Lundberg et al., “From local explanations to global understanding with explainable AI for trees,” Nature Machine Intelligence, vol. 2, no. 1, pp. 56–67, 2020, doi:10.1038/s42256-019-0138-9. [Source](https://doi.org/10.1038/s42256-019-0138-9)

14. D. Nguyen, Y. Wei, E. J. Belval, M. P. Thompson, B. M. Gannon, J. D. Young, C. D. O'Connor, and D. E. Calkin, “An optimization model to prioritize fuel treatments within a landscape fuel break network,” PLoS ONE, vol. 19, no. 12, art. e0313591, 2024, doi:10.1371/journal.pone.0313591. [Source](https://doi.org/10.1371/journal.pone.0313591)

15. V. J. Pasquarella, C. F. Brown, W. Czerwinski, and W. J. Rucklidge, “Comprehensive quality assessment of optical satellite imagery using weakly supervised video learning,” in Proc. IEEE/CVF Conf. Computer Vision and Pattern Recognition Workshops (CVPRW), pp. 2125–2135, 2023.

16. Office of the Principal Scientific Adviser to the Government of India, “Pine Needle Briquetting.” [Online]. Available: [Source](https://www.psa.gov.in/livelihood/9923)

17. D. R. Roberts et al., “Cross-validation strategies for data with temporal, spatial, hierarchical, or phylogenetic structure,” Ecography, vol. 40, no. 8, pp. 913–929, 2017, doi:10.1111/ecog.02881. [Source](https://doi.org/10.1111/ecog.02881)

18. W. Schroeder, P. Oliva, L. Giglio, and I. A. Csiszar, “The new VIIRS 375 m active fire detection data product: Algorithm description and initial assessment,” Remote Sensing of Environment, vol. 143, pp. 85–96, 2014, doi:10.1016/j.rse.2013.12.008. [Source](https://doi.org/10.1016/j.rse.2013.12.008)

19. R. D. Singh, S. Gumber, R. C. Sundriyal, J. Ram, and S. P. Singh, “Chir pine forest and pre-monsoon drought determine spatial, and temporal patterns of forest fires in Uttarakhand Himalaya,” Tropical Ecology, vol. 65, no. 1, pp. 32–42, 2024, doi:10.1007/s42965-023-00306-9. [Source](https://doi.org/10.1007/s42965-023-00306-9)

20. H. Thi Hang, J. Mallick, S. Alqadhi, A. A. Bindajam, and H. G. Abdo, “Exploring forest fire susceptibility and management strategies in Western Himalaya: Integrating ensemble machine learning and eXplainable AI for accurate prediction and comprehensive analysis,” Environmental Technology & Innovation, vol. 35, art. 103655, 2024, doi:10.1016/j.eti.2024.103655. [Source](https://doi.org/10.1016/j.eti.2024.103655)

21. V. Tyagi, S. P. Singh, R. D. Singh, and S. Gumber, “Chir pine and banj oak responses to pre-monsoon drought across slope aspects and positions in Central Himalaya,” Environmental Monitoring and Assessment, vol. 195, no. 2, art. 258, 2023, doi:10.1007/s10661-022-10860-9. [Source](https://doi.org/10.1007/s10661-022-10860-9)

22. D. Yemshanov, N. Liu, E. W. Neilson, D. Thompson, F. H. Koch, and K. Gritter, “A network optimization framework for fuel break planning in wildfire-prone landscapes: Accounting for fuel break failures and wildlife conservation goals,” PLOS Complex Systems, vol. 3, no. 8, art. e0000117, 2026, doi:10.1371/journal.pcsy.0000117. [Source](https://doi.org/10.1371/journal.pcsy.0000117)

23. D. Zanaga et al., “ESA WorldCover 10 m 2021 v200,” Zenodo, 2022, doi:10.5281/zenodo.7254221. [Source](https://doi.org/10.5281/zenodo.7254221)

24. FAO, GAUL 2025, second-level administrative units. FAO/GAUL/2025/level2. [Source](https://developers.google.com/earth-engine/datasets/catalog/FAO_GAUL_2025_level2)

25. SciPy developers, Mixed-integer linear programming with HiGHS. scipy.optimize.milp. [Source](https://docs.scipy.org/doc/scipy/reference/generated/scipy.optimize.milp.html)

26. European Union and ESA, Harmonized Sentinel-2 surface reflectance, Level-2A. COPERNICUS/S2_SR_HARMONIZED. [Source](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED)

27. Google, Cloud Score+ S2 Harmonized V1. GOOGLE/CLOUD_SCORE_PLUS/V1/S2_HARMONIZED. [Source](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_CLOUD_SCORE_PLUS_V1_S2_HARMONIZED)

28. Google and World Resources Institute, Dynamic World V1. GOOGLE/DYNAMICWORLD/V1. [Source](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_DYNAMICWORLD_V1)

29. Google Earth Engine, ImageCollection.filterDate. [Source](https://developers.google.com/earth-engine/apidocs/ee-imagecollection-filterdate)

30. NASA and USGS, SRTM digital elevation, 30 m, version 3. USGS/SRTMGL1_003. [Source](https://developers.google.com/earth-engine/datasets/catalog/USGS_SRTMGL1_003)

31. NASA, VIIRS 375 m active fire product user guide, Collection 2. [Source](https://www.earthdata.nasa.gov/s3fs-public/2024-07/VIIRS_C2_AF-375m_User_Guide_1.0.pdf)

32. OpenStreetMap contributors, Almora, Uttarakhand, India, Overpass extract, 30 November 2026. Archived road and track layers in the project cache (osm_drive_edges.gpkg, osm_track_edges.gpkg). Licence and attribution at . [Source](https://www.openstreetmap.org/copyright)

33. State of Uttarakhand, Response affidavit on behalf of Respondent No. 2, National Green Tribunal, O.A. No. 156 of 2024, Annexure 3, p. 299. Forest Department report on chir-pine needle collection. [Source](https://www.greentribunal.gov.in/sites/default/files/news_updates/Response%20Affidavit%20by%20R-%202%20in%20OA%20NO%20156%20of%202024%20%28Manoj%20Singh%20Negi%20Vs.%20MoEF%26CC%20%26%20Ors.%29.pdf#page=105)
