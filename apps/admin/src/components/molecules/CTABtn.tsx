import Link from "next/link";
import { IoArrowForward } from "react-icons/io5";

/**
 * The main call-to-action button of the site.
 *
 * Renders a Next.js `<Link>` styled as a pill with the brand gradient
 * (indigo #4F46E5 -> violet #8B5CF6), a soft indigo glow, a hover lift and an
 * arrow that nudges forward on hover. Focus is shown with a primary ring.
 *
 * @param {Object} props - The component props.
 * @param {string} props.children - The visible text label of the CTA button.
 * @param {string} props.href - The destination URL for the link.
 *
 * @example
 * ```tsx
 * <CTABtn href="/contact">Get in Touch</CTABtn>
 * ```
 *
 * @returns {React.JSX.Element} A styled, accessible CTA link.
 */

const CTABtn = ({
  children,
  href,
}: {
  children: string;
  href: string;
}): React.JSX.Element => {
  return (
    <Link
      href={href}
      title={children}
      aria-label={`${children} link`}
      className="bg-brand-gradient group relative mx-auto inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/30 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/40 hover:brightness-110 active:translate-y-0 active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base-100 sm:text-lg"
    >
      {/* Sheen sweeping across on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[300%]"
      />
      <span className="relative">{children}</span>
      <IoArrowForward
        aria-hidden="true"
        className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
      />
    </Link>
  );
};

export default CTABtn;
