import SectionHeader from '@/components/shared/SectionHeader';
import {
   cardBase,
   sectionBase,
   sectionSpacing,
} from '@/components/shared/sectionStyles';
import SiteConfig from '@nexca/config';
import { Container } from '@nexca/ui';
import { Metadata } from 'next';
import ListOfCountries from './components/ListOfCountries';
import MapAttribution from './components/MapAttribution';
import WorldMap from './components/WorldMap';
import { MAP_CATALOG } from './data/mapCatalog';

export const metadata: Metadata = {
   title: `World map | ${SiteConfig.name}`,
   description: `Interactive maps of ${MAP_CATALOG.length} countries and regions. Pick a country to explore its regions.`,
};

function MainMapPage() {
   return (
      <section className={`${sectionBase} ${sectionSpacing}`}>
         <Container>
            <SectionHeader
               as="h1"
               eyebrow="World map"
               title={
                  <>
                     Explore the world,{' '}
                     <span className="text-brand-gradient">region by region</span>
                  </>
               }
               subtitle="Pick a country on the map or from the list to open its interactive map and the stories behind each region."
            />
            <div className="grid gap-6 lg:grid-cols-12" id="worldMapPage">
               <div className={`${cardBase} p-3 sm:p-6 lg:col-span-8`}>
                  <WorldMap />
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-base-300 pt-4">
                     <ul className="flex flex-wrap items-center gap-4 text-xs text-base-content/70">
                        <li className="flex items-center gap-2">
                           <span className="size-3 rounded-sm bg-primary/20 ring-1 ring-primary/30" />
                           Detailed map
                        </li>
                        <li className="flex items-center gap-2">
                           <span className="size-3 rounded-sm bg-base-content/10" />
                           Not available yet
                        </li>
                     </ul>
                     <MapAttribution />
                  </div>
               </div>
               <aside className={`${cardBase} p-5 sm:p-6 lg:col-span-4`}>
                  <ListOfCountries />
               </aside>
            </div>
         </Container>
      </section>
   );
}

export default MainMapPage;
