'use client';
import { NEXCATHEME } from '@/config/Constants';
import { useEffect } from 'react';

export default function ThemeProvider({
   children,
}: {
   children: React.ReactNode;
}) {
   useEffect(() => {
      const savedTheme = localStorage.getItem('theme') || NEXCATHEME;
      document.documentElement.setAttribute('data-theme', savedTheme);
   }, []);

   return children;
}
