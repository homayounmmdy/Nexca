'use client';
import { MAPS_API_URL } from '@/config/apiConstants';
import { MapsCashType } from '@/types/CashTypes';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

/** Keeps the items of one country (and, when given, one province). */
export const filterMapContent = (
   items: MapsCashType[] | undefined,
   countryID: string,
   provinceID?: string | null
) =>
   (items ?? []).filter(
      (item) =>
         item.country === countryID &&
         (provinceID == null || item.province === provinceID)
   );

/**
 * Fetches all map content once (cached for 5 minutes) and returns the items of
 * a country, narrowed to one province when `provinceID` is set.
 *
 * Ids are the strings content is stored with: legacy numeric ids for the
 * countries that had hand-made maps, ISO / svg-world-maps codes otherwise
 * (see `getContentIds` in data/mapCatalog.ts).
 */
const useGetMapContent = (
   queryKey: string,
   countryID: string,
   provinceID?: string | null
) => {
   const {
      data: mainData,
      isLoading: loading,
      error,
   } = useQuery({
      queryKey: [queryKey],
      queryFn: () => axios.get(MAPS_API_URL).then((res) => res.data),
      staleTime: 1000 * 60 * 5, // Cache for 5 minutes
      refetchOnWindowFocus: false, // Avoid unnecessary refetches
      retry: false, // Disable retries on failure
   });

   if (error) {
      throw error;
   }

   const data = filterMapContent(mainData?.data, countryID, provinceID);
   return { data, loading };
};

export default useGetMapContent;
