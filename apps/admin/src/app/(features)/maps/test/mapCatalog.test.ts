import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getProvinceData } from '@/config/getProvinceData';
import { CountriesMapData } from '../data/countries';
import { LEGACY_MAP_IDS } from '../data/legacyIds';
import {
   getContentIds,
   getMapCountry,
   MAP_CATALOG,
   mapContentQueryKey,
   mapHref,
} from '../data/mapCatalog';

const publicDir = path.resolve(__dirname, '../../../../../public');

describe('map catalog', () => {
   it('has unique two-letter codes', () => {
      const codes = MAP_CATALOG.map((c) => c.code);
      expect(new Set(codes).size).toBe(codes.length);
      codes.forEach((code) => expect(code).toMatch(/^[A-Z]{2}$/));
   });

   it('has a data file for every map', () => {
      MAP_CATALOG.forEach(({ key }) =>
         expect(fs.existsSync(path.join(publicDir, 'maps/data', `${key}.json`))).toBe(true)
      );
   });

   it('keeps the old country URLs', () => {
      CountriesMapData.forEach(({ code }) => {
         expect(getMapCountry(code.toLowerCase())).toBeDefined();
         expect(mapHref(code)).toBe(`/maps/${code.toLowerCase()}`);
      });
   });

   it('builds the legacy react-query key', () => {
      expect(mapContentQueryKey('ad')).toBe('AD_map_content');
   });
});

describe('getContentIds', () => {
   it('uses legacy ids for countries that had hand-made maps', () => {
      expect(getContentIds('AD', 'AD07')).toEqual({ countryId: '4', provinceId: '7' });
      expect(getContentIds('de', 'DE-BY')).toEqual({ countryId: '62', provinceId: '2' });
      expect(getContentIds('SE')).toEqual({ countryId: '160', provinceId: null });
   });

   it('never falls back to the whole country for an unmapped region', () => {
      expect(getContentIds('GL', 'GLUO').provinceId).toBe('GLUO');
   });

   it('uses ISO and region codes for other countries', () => {
      expect(getContentIds('fr', 'FR-IDF')).toEqual({ countryId: 'FR', provinceId: 'FR-IDF' });
   });

   it('maps to the same country ids the admin form writes', () => {
      CountriesMapData.forEach(({ code, secid }) =>
         expect(LEGACY_MAP_IDS[code].countryId).toBe(secid)
      );
   });

   it('reaches every legacy province (except Qeqertalik, merged on the new map)', () => {
      CountriesMapData.forEach(({ code, secid }) => {
         const reachable = new Set(Object.values(LEGACY_MAP_IDS[code].provinces));
         const missing = getProvinceData(secid)
            .map((p) => p.secid)
            .filter((id) => !reachable.has(id));
         expect(missing).toEqual(code === 'GL' ? ['3'] : []);
      });
   });

   it('only uses region codes that exist on the svg-world-maps map', () => {
      Object.entries(LEGACY_MAP_IDS).forEach(([code, { provinces }]) => {
         const { key } = getMapCountry(code)!;
         const data = JSON.parse(
            fs.readFileSync(path.join(publicDir, 'maps/data', `${key}.json`), 'utf8')
         );
         const regionCodes = new Set(data.states.map((s: { code: string }) => s.code));
         Object.keys(provinces).forEach((region) => expect(regionCodes.has(region)).toBe(true));
      });
   });
});
