'use client';
import { Container } from '@nexca/ui';
import { motion } from 'framer-motion';
import React from 'react';
import { TechStackData } from '../data/TechStackData';
import FeatureCard from './FeatureCard';
import SectionHeader from '@/components/shared/SectionHeader';
import { sectionBase, sectionSpacing } from '@/components/shared/sectionStyles';

const TechStacks: React.FC = () => {
   const container = {
      hidden: { opacity: 0 },
      show: {
         opacity: 1,
         transition: {
            staggerChildren: 0.12,
            delayChildren: 0.15,
         },
      },
   };

   return (
      <section
         className={`relative overflow-hidden ${sectionBase} ${sectionSpacing}`}
      >
         {/* Subtle dotted backdrop in the primary tint */}
         <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(color-mix(in_oklab,var(--color-primary)_22%,transparent)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
         />

         <Container className="relative">
            {/* Header Section */}
            <SectionHeader
               title="Our Tech Arsenal"
               subtitle="Discover the cutting-edge technologies powering our digital excellence. Each tool is carefully selected to deliver unparalleled performance and innovation."
            />

            {/* Tech Stack Grid */}
            <motion.div
               variants={container}
               initial="hidden"
               whileInView="show"
               viewport={{ once: true, margin: '-50px' }}
               className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
            >
               {TechStackData.map((data) => (
                  <FeatureCard key={data.title} data={data} />
               ))}
            </motion.div>
         </Container>
      </section>
   );
};

export default TechStacks;
