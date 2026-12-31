/**
 * Countries that map content can be written for in the admin panel
 * (EditMapsForm, admin maps list) and that the header "World Map" menu links
 * to. `secid` is the legacy country id stored in map content; keep it stable.
 *
 * Every country svg-world-maps supports has a public map page; see
 * `mapCatalog.ts` for the full list.
 */
export type CountriesMapDataType = {
   secid: string;
   name: string;
   code: string;
};

export const CountriesMapData: CountriesMapDataType[] = [
   { secid: '1', name: 'Afghanistan', code: 'AF' },
   { secid: '2', name: 'Albania', code: 'AL' },
   { secid: '3', name: 'Algeria', code: 'DZ' },
   { secid: '4', name: 'Andorra', code: 'AD' },
   { secid: '62', name: 'Germany', code: 'DE' },
   { secid: '73', name: 'Iceland', code: 'IS' },
   { secid: '160', name: 'Sweden', code: 'SE' },
   { secid: '200', name: 'Greenland', code: 'GL' },
];
