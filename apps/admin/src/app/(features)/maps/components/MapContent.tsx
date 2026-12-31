'use client';
import useGetMapContent from '@/app/(features)/maps/hooks/useGetMapContent';
import { Spinner } from '@/components/atoms';
import { PostItem } from '@/components/posts';
import { MapsCashType } from '@/types/CashTypes';
import { FiFileText } from 'react-icons/fi';

interface Props {
   /** react-query key for this country's content, e.g. "DE_map_content". */
   queryKey: string;
   /** Country id content is stored with. */
   countryID: string;
   /** Province id; `null` shows every item of the country. */
   provinceID?: string | null;
   /** Name of what is being shown, used in the empty state. */
   placeName: string;
}

/** Map content (admin-editable posts) for a country or one of its provinces. */
const MapContent = ({ queryKey, countryID, provinceID, placeName }: Props) => {
   const { data, loading } = useGetMapContent(queryKey, countryID, provinceID);

   if (loading) {
      return (
         <div className="py-12">
            <Spinner />
         </div>
      );
   }

   if (data.length === 0) {
      return (
         <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-base-300 bg-base-100 px-6 py-12 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
               <FiFileText className="size-5" aria-hidden />
            </span>
            <p className="font-semibold text-base-content">
               No content for {placeName} yet
            </p>
            <p className="max-w-sm text-sm text-base-content/60">
               Pick another region on the map, or check back later.
            </p>
         </div>
      );
   }

   return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
         {data.map((content: MapsCashType) => (
            <PostItem
               post={{
                  ...content,
                  disableLinks: true,
                  disableHoverEffect: true,
               }}
               key={content._id}
            />
         ))}
      </div>
   );
};

export default MapContent;
