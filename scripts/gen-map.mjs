import { geoMercator, geoPath } from "d3-geo";
import { writeFileSync } from "fs";

// Try multiple GeoJSON sources for Ireland counties
const urls = [
  "https://raw.githubusercontent.com/martynafford/ireland-geojson/main/ireland-counties.geojson",
  "https://raw.githubusercontent.com/wmgeolab/geoBoundaries/main/releaseData/gbOpen/IRL/ADM1/geoBoundaries-IRL-ADM1_simplified.geojson",
];

let geojson = null;

for (const url of urls) {
  try {
    const resp = await fetch(url);
    if (resp.ok) {
      geojson = await resp.json();
      console.log("Fetched from:", url);
      console.log("Features:", geojson.features.length);
      console.log(
        "Properties sample:",
        JSON.stringify(geojson.features[0].properties)
      );
      break;
    } else {
      console.log("HTTP", resp.status, "from", url);
    }
  } catch (e) {
    console.log("Failed:", url, e.message);
  }
}

if (!geojson) {
  console.log("Could not fetch GeoJSON");
  process.exit(1);
}

// Create projection centered on Ireland
const projection = geoMercator()
  .center([-7.5, 53.5])
  .scale(4500)
  .translate([250, 350]);

const pathGen = geoPath(projection);

const paths = {};
for (const feature of geojson.features) {
  const name =
    feature.properties.shapeName ||
    feature.properties.NAME ||
    feature.properties.name ||
    feature.properties.COUNTY ||
    feature.properties.county ||
    "unknown";
  const d = pathGen(feature);
  paths[name] = d;
  console.log(`  ${name}: ${d ? d.substring(0, 60) + "..." : "null"}`);
}

// Write output
writeFileSync("lib/ireland-map-paths.json", JSON.stringify(paths, null, 2));
console.log("\nWrote lib/ireland-map-paths.json with", Object.keys(paths).length, "counties");
