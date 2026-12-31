#!/usr/bin/env node
/**
 * Syncs the optional country maps of `svg-world-maps` into the admin app.
 *
 * svg-world-maps only bundles the World map; every other map lives in the
 * `svg-world-maps-data` repository and is normally pulled in one by one with
 * `npx add-map <name>` (which writes a `.ts` file per map). We support every
 * map the package knows about, so instead of 200+ TypeScript modules we store
 * each map as a static JSON file under `public/maps/data/<key>.json` that the
 * client fetches on demand and hands to `registerMapData`. Nothing is added to
 * the JS bundle.
 *
 * It also writes `src/app/(features)/maps/data/catalog.json`: the list of
 * supported countries ({ key, code, name }) used for routing, the country
 * list and the sitemap.
 *
 * Usage (from apps/admin):  node scripts/sync-map-data.mjs
 *
 * Map data © SimpleMaps (https://simplemaps.com), used under the SimpleMaps
 * SVG Map Library License (https://simplemaps.com/resources/svg-license).
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { ALL_MAP_KEYS } from 'svg-world-maps/dist/types.js';
import World from 'svg-world-maps/dist/maps/World.js';

const DATA_REPO = 'homayounmmdy/svg-world-maps-data';
const DATA_VERSION = 'main';
const CDN = `https://cdn.jsdelivr.net/gh/${DATA_REPO}@${DATA_VERSION}/maps`;
const TREE_API = `https://api.github.com/repos/${DATA_REPO}/git/trees/${DATA_VERSION}?recursive=1`;

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public/maps/data');
const catalogPath = path.join(
   root,
   'src/app/(features)/maps/data/catalog.json'
);

/** Upper-case, alphanumerics only, so `timorleste` matches `TIMOR-LESTE`. */
const normalise = (s) => s.toUpperCase().replace(/[^A-Z0-9]/g, '');

/** Package keys whose data file is spelled differently in the data repo. */
const FILE_ALIASES = {
   cte_d_ivoire: 'COTE_D_IVOIRE',
};

/**
 * ISO 3166-1 alpha-2 codes for maps whose data file carries a wrong or
 * non-standard code (Tunisia ships as "TH", the USA as "USA", Europe as "XE").
 */
const CODE_OVERRIDES = {
   tunisia: 'TN',
   usa: 'US',
   europe: 'EU',
};

/** Country names as the World map spells them, keyed by ISO code. */
const WORLD_NAMES = new Map(World.countries.map((c) => [c.code, c.name]));

/** Evaluates a map module (`const X = {...}; export default X`) to a plain object. */
const evaluateMapModule = (source) => {
   const match = source.match(/export\s+default\s+([A-Za-z_$][\w$]*)\s*;?\s*$/);
   if (!match) throw new Error('no default export found');
   const body = source.replace(match[0], '');
   return vm.runInNewContext(`${body}\n;(${match[1]})`, {}, { timeout: 5000 });
};

const pickMapData = (data) => {
   const out = { viewBox: data.viewBox };
   if (data.states) out.states = data.states;
   if (data.countries) out.countries = data.countries;
   if (data.labels) out.labels = data.labels;
   if (data.capitals) out.capitals = data.capitals;
   return out;
};

async function main() {
   const tree = await fetch(TREE_API).then((r) => r.json());
   const files = (tree.tree || [])
      .map((t) => t.path)
      .filter((p) => p.startsWith('maps/') && p.endsWith('.ts'))
      .map((p) => p.slice(5, -3));
   const byNormalised = new Map(files.map((f) => [normalise(f), f]));

   fs.mkdirSync(outDir, { recursive: true });
   const catalog = [];
   const missing = [];
   const keys = ALL_MAP_KEYS.filter((k) => k !== 'world');

   const queue = [...keys];
   const worker = async () => {
      while (queue.length) {
         const key = queue.shift();
         const file = FILE_ALIASES[key] ?? byNormalised.get(normalise(key));
         if (!file) {
            missing.push(key);
            continue;
         }
         const res = await fetch(`${CDN}/${encodeURIComponent(file)}.ts`);
         if (!res.ok) {
            missing.push(`${key} (HTTP ${res.status})`);
            continue;
         }
         const data = evaluateMapModule(await res.text());
         fs.writeFileSync(
            path.join(outDir, `${key}.json`),
            JSON.stringify(pickMapData(data))
         );
         const code = CODE_OVERRIDES[key] ?? String(data.code).toUpperCase();
         catalog.push({ key, code, name: WORLD_NAMES.get(code) ?? data.name });
      }
   };
   await Promise.all(Array.from({ length: 8 }, worker));

   const seen = new Set();
   for (const { key, code } of catalog) {
      if (!/^[A-Z]{2}$/.test(code)) throw new Error(`${key}: bad code ${code}`);
      if (seen.has(code)) throw new Error(`${key}: duplicate code ${code}`);
      seen.add(code);
   }
   catalog.sort((a, b) => a.name.localeCompare(b.name));
   fs.writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
   console.log(`✅ ${catalog.length} maps written to ${path.relative(root, outDir)}`);
   if (missing.length) console.warn(`⚠️  No data for: ${missing.join(', ')}`);
}

main().catch((err) => {
   console.error(err);
   process.exit(1);
});
