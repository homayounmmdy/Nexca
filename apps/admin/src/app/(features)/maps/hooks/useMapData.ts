'use client';
import { useQuery } from '@tanstack/react-query';
import { registerMapData } from 'svg-world-maps';
import type { MapData, MapType } from 'svg-world-maps/dist/types';
import { mapDataUrl } from '../data/mapCatalog';

/**
 * Loads an optional svg-world-maps map from /public/maps/data and registers it
 * with `registerMapData`, so `createMap(key)` can draw it. Data files are
 * produced by `scripts/sync-map-data.mjs`.
 */
const useMapData = (key: MapType) =>
   useQuery({
      queryKey: ['svg-world-maps', key],
      queryFn: async (): Promise<MapData> => {
         const res = await fetch(mapDataUrl(key));
         if (!res.ok) throw new Error(`Map "${key}" could not be loaded`);
         const data = (await res.json()) as MapData;
         registerMapData(key, data);
         return data;
      },
      staleTime: Infinity,
      gcTime: Infinity,
      retry: 1,
   });

export default useMapData;
