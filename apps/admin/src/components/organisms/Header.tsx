'use client';
import { Container, SiteNameLink } from '@/components/atoms';
import { GitHubBtn, HamburgerIcon, ThemeBtn } from '@/components/molecules';
import { DEV_MODE } from '@/config/Constants';
import HeaderMenuConfig from '@/config/HeaderMenuConfig';
import RouteConfig from '@/config/RouteConfig';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { IoArrowForward } from 'react-icons/io5';
import DesktopMenu from './DesktopMenu';
import MobileMenu from './MobileMenu';

/**
 * Site header.
 *
 * Fixed, full-width "glass" bar (translucent theme surface + backdrop blur/saturate)
 * that stays readable over scrolling content. Its height is 80px (h-20) to match
 * the `mt-[80px]` offset of <main> in the root layout and the `top-[80px]` of the
 * mobile menu.
 */
const Header = () => {
   const navBar = HeaderMenuConfig();
   const [isOpen, setIsOpen] = useState(false);

   const toggleMenu = () => {
      setIsOpen(!isOpen);
   };

   // Close the mobile menu with the Escape key
   useEffect(() => {
      if (!isOpen) return;
      const onKeyDown = (event: KeyboardEvent) => {
         if (event.key === 'Escape') setIsOpen(false);
      };
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
   }, [isOpen]);

   // Check if the environment is production
   const isDev = process.env.NEXT_PUBLIC_STATUS === DEV_MODE;
   // Animation variants for the header

   const headerVariants = isDev
      ? undefined
      : {
           hidden: { opacity: 0, y: -20 },
           visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        };

   return (
      <>
         <motion.header
            className="glass-surface fixed inset-x-0 top-0 z-50 h-20 border-b shadow-[0_8px_32px_-12px_rgba(15,23,42,0.18)] transition-colors"
            initial={isDev ? false : 'hidden'}
            animate={isDev ? false : 'visible'}
            variants={headerVariants}
         >
            {/* Brand hairline along the bottom edge */}
            <span
               aria-hidden="true"
               className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
            />
            <Container className="navbar h-full min-h-0 py-0">
               <div className="navbar-start lg:w-auto lg:flex-none">
                  <HamburgerIcon isOpen={isOpen} toggleMenu={toggleMenu} />
                  <div className="flex items-center gap-2">
                     <SiteNameLink />
                  </div>
               </div>
               <nav
                  aria-label="Main navigation"
                  className="navbar-center relative hidden lg:flex lg:flex-1 lg:justify-center"
               >
                  <DesktopMenu nav={navBar} />
               </nav>
               <div className="navbar-end gap-2 lg:w-auto lg:flex-none">
                  <ThemeBtn />
                  <GitHubBtn aStyle="hidden lg:block" />
                  <Link
                     href={RouteConfig.admin.base}
                     title="Admin Demo"
                     className="bg-brand-gradient hidden shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white shadow-md shadow-primary/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/30 hover:brightness-110 active:translate-y-0 active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base-100 sm:inline-flex lg:hidden xl:inline-flex"
                  >
                     Admin Demo
                     <IoArrowForward aria-hidden="true" className="h-4 w-4" />
                  </Link>
               </div>
            </Container>
         </motion.header>
         {isOpen && (
            <>
               <div
                  aria-hidden="true"
                  className="fixed inset-0 z-40 bg-base-content/20 backdrop-blur-sm lg:hidden"
                  onClick={() => setIsOpen(false)}
               ></div>
               <MobileMenu nav={navBar} />
            </>
         )}
      </>
   );
};

export default Header;
