import SiteConfig from '@nexca/config';
import { MAP_CATALOG, mapHref } from './(features)/maps/data/mapCatalog';

/**
 * Generates a sitemap for the website.
 *
 * This function returns an array of objects, each representing a URL in the sitemap.
 * The URLs are constructed using the base URL from the site configuration.
 *
 * @returns {Array<{url: string}>} - An array of objects containing the URLs for the sitemap.
 */
export default function sitemap() {
   return [
      {
         url: SiteConfig.siteURL, // Homepage URL
      },
      {
         url: `${SiteConfig.siteURL}/templates`, // URL for the templates page
      },
      {
         url: `${SiteConfig.siteURL}/services/1`, // URL for a specific service page
      },
      {
         url: `${SiteConfig.siteURL}/about`, // URL for the about page
      },
      {
         url: `${SiteConfig.siteURL}/contacts`, // URL for the contact page
      },
      {
         url: `${SiteConfig.siteURL}/maps`, // URL for the world map
      },
      // One URL per country map (svg-world-maps)
      ...MAP_CATALOG.map(({ code }) => ({
         url: `${SiteConfig.siteURL}${mapHref(code)}`,
      })),
   ];
}
