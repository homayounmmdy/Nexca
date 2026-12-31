'use client';
import {JSX} from 'react';
import classNames from 'classnames';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HeaderModeType } from '@/types/entities';

interface Props {
   name: string;
   href: string;
   type?: HeaderModeType;
}
/**
 * A responsive navigation link component used in the site header.
 * Adapts its styling based on the current route and display mode (desktop or mobile).
 * Highlights the active link by comparing the `href` prop with the current pathname.
 *
 * @component
 * @example
 * <HeaderNavLink name="Home" href="/" type="desktop" />
 * <HeaderNavLink name="About" href="/about" type="mobile" />
 *
 * @param {Object} props - The component props.
 * @param {string} props.name - The display text of the navigation link.
 * @param {string} props.href - The URL path the link points to. Used to determine active state.
 * @param {import('@/types/entities').HeaderModeType} [props.type='desktop'] - The display mode: 'desktop' or 'mobile'. Affects styling and layout.
 *
 * @returns {JSX.Element} A styled Next.js Link component that indicates the active route.
 */
const HeaderNavLink = ({
   name,
   href,
   type = 'desktop',
}: Props): JSX.Element => {
   const pathname = usePathname();
   const isActive = pathname === href;
   const focusRing =
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base-100';

   const DesktopClasses = classNames(
      'inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 text-sm capitalize transition-colors duration-200 ease-in-out',
      focusRing,
      {
         'font-medium text-base-content/75 hover:bg-primary/10 hover:text-primary':
            !isActive,
         'bg-primary/10 text-primary font-semibold': isActive,
      }
   );

   const MobileClasses = classNames(
      'block w-full rounded-xl border px-4 py-2.5 text-center font-medium capitalize transition-colors duration-200 ease-in-out',
      focusRing,
      {
         'border-base-300 text-base-content hover:border-primary/40 hover:bg-primary/10 hover:text-primary':
            !isActive,
         'border-primary bg-primary text-primary-content': isActive,
      }
   );
   return (
      <Link
         href={href}
         title={name}
         aria-current={isActive ? 'page' : undefined}
         className={type === 'desktop' ? DesktopClasses : MobileClasses}
      >
         {name}
      </Link>
   );
};

export default HeaderNavLink;
