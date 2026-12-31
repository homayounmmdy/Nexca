'use client';
import Link from 'next/link';
import { useDeferredValue, useMemo, useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { MAP_CATALOG, MapCountry, mapHref } from '../data/mapCatalog';

const normalise = (s: string) =>
   s
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

/** Countries whose name or ISO code matches the query. */
export const searchCountries = (
   countries: MapCountry[],
   query: string
): MapCountry[] => {
   const q = normalise(query.trim());
   if (!q) return countries;
   return countries.filter(
      (c) => normalise(c.name).includes(q) || c.code.toLowerCase() === q
   );
};

interface Props {
   /** Code of the country being viewed, highlighted in the list. */
   activeCode?: string;
}

/** Searchable list of every country svg-world-maps has a map for. */
const ListOfCountries = ({ activeCode }: Props) => {
   const [query, setQuery] = useState('');
   const deferredQuery = useDeferredValue(query);
   const results = useMemo(
      () => searchCountries(MAP_CATALOG, deferredQuery),
      [deferredQuery]
   );

   return (
      <div className="flex h-full flex-col">
         <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-bold tracking-tight text-base-content">
               Country maps
            </h2>
            <span className="text-sm text-base-content/60">
               {results.length} of {MAP_CATALOG.length}
            </span>
         </div>

         <label className="input mt-4 w-full rounded-xl border-base-300 bg-base-100 focus-within:border-primary focus-within:outline-primary/30">
            <FiSearch className="size-4 text-base-content/50" aria-hidden />
            <input
               type="search"
               value={query}
               onChange={(e) => setQuery(e.target.value)}
               placeholder="Search countries"
               aria-label="Search countries"
               className="grow"
            />
         </label>

         <ul
            className="mt-4 flex max-h-[28rem] flex-wrap content-start gap-2 overflow-y-auto pr-1 lg:max-h-none lg:flex-1 lg:basis-0"
            aria-label="Countries with a map"
         >
            {results.map((country) => {
               const active = country.code === activeCode?.toUpperCase();
               return (
                  <li key={country.code}>
                     <Link
                        href={mapHref(country.code)}
                        aria-current={active ? 'page' : undefined}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                           active
                              ? 'border-primary bg-primary text-primary-content'
                              : 'border-base-300 bg-base-100 text-base-content/80 hover:border-primary/40 hover:bg-primary/10 hover:text-primary'
                        }`}
                     >
                        <span className="text-[0.65rem] font-semibold tracking-wider opacity-60">
                           {country.code}
                        </span>
                        {country.name}
                     </Link>
                  </li>
               );
            })}
            {results.length === 0 && (
               <li className="w-full py-6 text-center text-sm text-base-content/60">
                  No country matches “{query}”.
               </li>
            )}
         </ul>
      </div>
   );
};

export default ListOfCountries;
