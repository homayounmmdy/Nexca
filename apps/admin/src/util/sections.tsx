// utils/sections.ts
import { SectionsConfig } from '@/config/sections';
import { SECTIONS_CONFIG } from '@/config/Constants';

type Section = {
   id: number;
   activate: boolean;
};

const getSectionsConfig = (): Section[] => {
   if (typeof window === 'undefined') {
      return SectionsConfig; // Server-side returns default config
   }

   try {
      const storedConfig = localStorage.getItem(SECTIONS_CONFIG);
      return storedConfig ? JSON.parse(storedConfig) : SectionsConfig;
   } catch {
      return SectionsConfig; // Fallback if localStorage fails
   }
};

export const isSectionActive = (id: number): boolean => {
   const config = getSectionsConfig();
   const section = config.find((s) => s.id === id);
   return section?.activate ?? false; // Default to false if section not found
};
