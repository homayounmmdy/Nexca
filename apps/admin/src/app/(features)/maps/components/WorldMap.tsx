'use client';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { getMapCountry, mapHref } from '../data/mapCatalog';
import SvgMap, { MapRegion } from './SvgMap';

const isSupported = (code: string) => !!getMapCountry(code);

/**
 * The svg-world-maps World map. Countries with a detailed map are tinted and
 * open their country page on click; the rest stay neutral.
 */
const WorldMap = () => {
   const router = useRouter();

   const handleSelect = useCallback(
      ({ code }: MapRegion) => router.push(mapHref(code)),
      [router]
   );

   return (
      <SvgMap
         mapType="world"
         label="World map: select a country to open its map"
         onRegionSelect={handleSelect}
         isRegionEnabled={isSupported}
         tooltip={(region, enabled) => (
            <>
               {region.name}
               {!enabled && (
                  <span className="ml-1 font-normal opacity-70">
                     · no detailed map yet
                  </span>
               )}
            </>
         )}
      />
   );
};

export default WorldMap;
