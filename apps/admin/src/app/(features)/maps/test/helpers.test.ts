import { describe, expect, it } from 'vitest';
import { MapsCashType } from '@/types/CashTypes';
import { getRegions } from '../components/CountryMapView';
import { searchCountries } from '../components/ListOfCountries';
import { MAP_CATALOG } from '../data/mapCatalog';
import { filterMapContent } from '../hooks/useGetMapContent';

describe('searchCountries', () => {
   it('returns everything for an empty query', () => {
      expect(searchCountries(MAP_CATALOG, '  ')).toHaveLength(MAP_CATALOG.length);
   });

   it('matches names without accents and exact ISO codes', () => {
      expect(searchCountries(MAP_CATALOG, 'swed').map((c) => c.code)).toEqual(['SE']);
      expect(searchCountries(MAP_CATALOG, 'de').map((c) => c.code)).toContain('DE');
   });
});

describe('filterMapContent', () => {
   const items = [
      { _id: 'a', country: '4', province: '7' },
      { _id: 'b', country: '4', province: '2' },
      { _id: 'c', country: '62', province: '7' },
   ] as MapsCashType[];

   it('filters by country, and by province when given', () => {
      expect(filterMapContent(items, '4').map((i) => i._id)).toEqual(['a', 'b']);
      expect(filterMapContent(items, '4', '7').map((i) => i._id)).toEqual(['a']);
      expect(filterMapContent(undefined, '4')).toEqual([]);
   });
});

describe('getRegions', () => {
   it('dedupes and sorts regions', () => {
      const regions = getRegions({
         viewBox: '0 0 1 1',
         states: [
            { code: 'B', name: 'Beta', path: 'M0 0' },
            { code: 'A', name: 'Alpha', path: 'M0 0' },
            { code: 'B', name: 'Beta', path: 'M1 1' },
         ],
      });
      expect(regions).toEqual([
         { code: 'A', name: 'Alpha' },
         { code: 'B', name: 'Beta' },
      ]);
   });
});
