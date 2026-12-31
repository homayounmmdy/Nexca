/**
 * Shared class names for landing-style pages (landing, world map) so every section speaks the same
 * visual language: one container width, one vertical rhythm, one card style.
 * Colours come from the daisyUI "nexca" theme tokens (primary, base-*, ...).
 */

/** Vertical rhythm shared by every landing-style section. */
export const sectionSpacing = 'py-16 sm:py-20 lg:py-24';

/** Alternating section backgrounds (page bg vs surface) for gentle rhythm. */
export const sectionAlt = 'bg-base-200';
export const sectionBase = 'bg-base-100';

/** Card surface used by feature, tech, FAQ, stats and price cards. */
export const cardBase =
   'rounded-2xl border border-base-300 bg-base-100 shadow-sm shadow-base-content/5';

/** Hover lift for interactive cards. */
export const cardHover =
   'transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10';

/** Primary-ringed focus state used on interactive elements. */
export const focusRing =
   'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base-100';

/** Solid primary button (secondary actions; the brand gradient is reserved for the main CTA). */
export const buttonPrimary = `btn btn-primary h-12 w-full rounded-xl text-base font-semibold shadow-md shadow-primary/20 ${focusRing}`;

/** Neutral outline button. */
export const buttonOutline = `btn h-12 w-full rounded-xl border-base-300 bg-base-100 text-base font-semibold text-base-content shadow-none hover:border-primary hover:bg-primary/5 hover:text-primary ${focusRing}`;

/** Section heading styles. */
export const eyebrowClass =
   'inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary';
export const headingClass =
   'text-3xl font-bold tracking-tight text-base-content sm:text-4xl lg:text-5xl';
export const subtitleClass =
   'mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-base-content/70';
