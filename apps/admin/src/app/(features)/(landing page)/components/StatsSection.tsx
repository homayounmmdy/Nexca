'use client';

import useGetStats from '@/hooks/useGetStats';
import { Container } from '@nexca/ui';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useCountUp } from 'use-count-up';
import SectionHeader from '@/components/shared/SectionHeader';
import { sectionBase, sectionSpacing } from '@/components/shared/sectionStyles';

const StatItem = ({ label, count }: { label: string; count: number }) => {
   const ref = useRef(null);
   const isInView = useInView(ref, { once: true });
   const { value } = useCountUp({
      isCounting: isInView,
      end: count,
      duration: 1.5,
   });

   return (
      <motion.div
         ref={ref}
         initial={{ opacity: 0, y: 40 }}
         animate={isInView ? { opacity: 1, y: 0 } : {}}
         transition={{ duration: 0.6 }}
         className="flex flex-col border-b border-base-300 p-8 text-center last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
      >
         <dt className="order-2 mt-3 text-sm font-semibold uppercase tracking-widest text-base-content/60">
            {label}
         </dt>
         <dd className="order-1 text-5xl font-extrabold leading-none tracking-tight text-primary tabular-nums">
            {value}
         </dd>
      </motion.div>
   );
};

const StatsSection = () => {
   const data = useGetStats();

   return (
      <section className={`${sectionBase} ${sectionSpacing}`}>
         <Container>
            <SectionHeader
               title="See What we have"
               subtitle="Here are list of the available posts, sections and services in our website"
            />

            <div className="mx-auto max-w-4xl">
               <dl className="relative overflow-hidden rounded-2xl border border-base-300 bg-base-100 shadow-sm shadow-base-content/5 sm:grid sm:grid-cols-3">
                  {/* Accent (cyan) data highlight along the top edge */}
                  <span
                     aria-hidden="true"
                     className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary via-accent to-primary"
                  />
                  <StatItem label="Posts" count={data.posts.length} />
                  <StatItem label="Sections" count={data.sections.length} />
                  <StatItem label="Services" count={data.services.length} />
               </dl>
            </div>
         </Container>
      </section>
   );
};

export default StatsSection;
