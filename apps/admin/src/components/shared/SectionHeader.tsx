'use client';
import { motion } from 'framer-motion';
import React from 'react';
import { eyebrowClass, headingClass, subtitleClass } from './sectionStyles';

interface Props {
   /** Small uppercase label shown above the heading (optional). */
   eyebrow?: string;
   /** Heading content. */
   title: React.ReactNode;
   /** Supporting paragraph below the heading (optional). */
   subtitle?: React.ReactNode;
   /** Heading level, defaults to h2. */
   as?: 'h1' | 'h2';
   className?: string;
}

/**
 * Shared, centred section heading for landing-style pages (landing, world map, ...):
 * eyebrow pill -> bold heading -> muted subtitle, with one entrance animation.
 */
const SectionHeader = ({
   eyebrow,
   title,
   subtitle,
   as = 'h2',
   className = '',
}: Props) => {
   const Heading = as;
   return (
      <motion.div
         initial={{ opacity: 0, y: 24 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, margin: '-80px' }}
         transition={{ duration: 0.6, ease: 'easeOut' }}
         className={`mx-auto mb-12 max-w-3xl text-center lg:mb-16 ${className}`}
      >
         {eyebrow && <span className={`${eyebrowClass} mb-4`}>{eyebrow}</span>}
         <Heading className={headingClass}>{title}</Heading>
         {subtitle && <p className={subtitleClass}>{subtitle}</p>}
      </motion.div>
   );
};

export default SectionHeader;
