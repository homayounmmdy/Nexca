import SiteConfig from '@nexca/config';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CountryMapView from '../components/CountryMapView';
import { getMapCountry, MAP_CATALOG } from '../data/mapCatalog';

interface Props {
   params: Promise<{ code: string }>;
}

/** One page per svg-world-maps map, keyed by ISO code: /maps/de, /maps/ad, ... */
export const generateStaticParams = () =>
   MAP_CATALOG.map(({ code }) => ({ code: code.toLowerCase() }));

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
   const country = getMapCountry((await params).code);
   if (!country) return {};
   return {
      title: `${country.name} map | ${SiteConfig.name}`,
      description: `Interactive map of ${country.name}: explore its regions and the stories behind them.`,
   };
}

export default async function CountryMapPage({ params }: Props) {
   const country = getMapCountry((await params).code);
   if (!country) notFound();
   return <CountryMapView key={country.code} country={country} />;
}
