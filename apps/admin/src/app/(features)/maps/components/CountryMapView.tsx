'use client';
import SectionHeader from '@/components/shared/SectionHeader';
import {
   cardBase,
   sectionBase,
   sectionSpacing,
} from '@/components/shared/sectionStyles';
import { Container } from '@nexca/ui';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { registerMapData } from 'svg-world-maps';
import type { MapData } from 'svg-world-maps/dist/types';
import {
   getContentIds,
   MapCountry,
   mapContentQueryKey,
} from '../data/mapCatalog';
import useMapData from '../hooks/useMapData';
import MapAttribution from './MapAttribution';
import MapContent from './MapContent';
import SvgMap, { MapRegion } from './SvgMap';

/** Unique regions of a map, sorted by name. */
export const getRegions = (data: MapData): MapRegion[] => {
   const seen = new Map<string, MapRegion>();
   for (const { code, name } of data.states ?? data.countries ?? []) {
      if (!seen.has(code)) seen.set(code, { code, name });
   }
   return [...seen.values()].sort((a, b) => a.name.localeCompare(b.name));
};

const pillClass = (active: boolean) =>
   `rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
      active
         ? 'border-primary bg-primary text-primary-content'
         : 'border-base-300 bg-base-100 text-base-content/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary'
   }`;

/** Country page: the country's svg-world-maps map, its regions and their content. */
const CountryMapView = ({ country }: { country: MapCountry }) => {
   const { data, isLoading, isError } = useMapData(country.key);
   const [selected, setSelected] = useState<MapRegion | null>(null);

   const regions = useMemo(() => {
      if (!data) return [];
      // Registered by the query already; repeated so a cached result is
      // always drawable even if the module registry was reset (HMR).
      registerMapData(country.key, data);
      return getRegions(data);
   }, [data, country.key]);

   const { countryId, provinceId } = getContentIds(country.code, selected?.code);
   const placeName = selected?.name ?? country.name;

   const toggle = (region: MapRegion) =>
      setSelected((current) => (current?.code === region.code ? null : region));

   return (
      <section className={`${sectionBase} ${sectionSpacing}`}>
         <Container>
            <Link
               href="/maps"
               className="mb-8 inline-flex items-center gap-2 rounded-full border border-base-300 bg-base-100 px-4 py-2 text-sm font-medium text-base-content/80 transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
               <FiArrowLeft aria-hidden />
               World map
            </Link>

            <SectionHeader
               as="h1"
               eyebrow={`${country.code} · Country map`}
               title={country.name}
               subtitle={
                  regions.length
                     ? `${regions.length} regions. Select one on the map or in the list to see its stories.`
                     : 'Select a region on the map to see its stories.'
               }
               className="lg:mb-12"
            />

            <div className="grid gap-6 lg:grid-cols-12">
               <div className={`${cardBase} p-3 sm:p-6 lg:col-span-8`}>
                  {isError ? (
                     <p className="py-24 text-center text-base-content/60">
                        The map of {country.name} could not be loaded.
                     </p>
                  ) : isLoading || !data ? (
                     <div
                        className="aspect-[4/3] w-full animate-pulse rounded-xl bg-base-200"
                        aria-label={`Loading the map of ${country.name}`}
                     />
                  ) : (
                     <SvgMap
                        mapType={country.key}
                        label={`Map of ${country.name}: select a region`}
                        selectedCode={selected?.code}
                        onRegionSelect={toggle}
                     />
                  )}
                  <div className="mt-4 flex justify-end border-t border-base-300 pt-4">
                     <MapAttribution />
                  </div>
               </div>

               <aside
                  className={`${cardBase} flex flex-col p-5 sm:p-6 lg:col-span-4`}
               >
                  <div className="flex items-baseline justify-between gap-3">
                     <h2 className="text-lg font-bold tracking-tight text-base-content">
                        Regions
                     </h2>
                     {regions.length > 0 && (
                        <span className="text-sm text-base-content/60">
                           {regions.length}
                        </span>
                     )}
                  </div>
                  <p className="mt-1 text-sm text-base-content/60" aria-live="polite">
                     Showing{' '}
                     <span className="font-semibold text-primary">{placeName}</span>
                  </p>
                  <ul className="mt-4 flex max-h-[24rem] min-h-0 flex-wrap content-start gap-2 overflow-y-auto pr-1 lg:max-h-none lg:flex-1 lg:basis-0">
                     <li>
                        <button
                           type="button"
                           className={pillClass(!selected)}
                           aria-pressed={!selected}
                           onClick={() => setSelected(null)}
                        >
                           All regions
                        </button>
                     </li>
                     {regions.map((region) => (
                        <li key={region.code}>
                           <button
                              type="button"
                              className={pillClass(selected?.code === region.code)}
                              aria-pressed={selected?.code === region.code}
                              onClick={() => toggle(region)}
                           >
                              {region.name}
                           </button>
                        </li>
                     ))}
                  </ul>
               </aside>
            </div>

            <div className="mt-12 lg:mt-16">
               <h2 className="mb-6 text-2xl font-bold tracking-tight text-base-content sm:text-3xl">
                  Stories from{' '}
                  <span className="text-brand-gradient">{placeName}</span>
               </h2>
               <MapContent
                  queryKey={mapContentQueryKey(country.code)}
                  countryID={countryId}
                  provinceID={provinceId}
                  placeName={placeName}
               />
            </div>
         </Container>
      </section>
   );
};

export default CountryMapView;
