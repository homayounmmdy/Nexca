'use client';
import { Container } from '@nexca/ui';
import { FullHoverAnimation } from '@/components/molecules';
import { motion, useReducedMotion } from 'framer-motion';
import React from 'react';
import { FeaturesData } from '../data/FeaturesData';
import FeatureCard from './FeatureCard';
import SectionHeader from '@/components/shared/SectionHeader';
import { sectionBase, sectionSpacing } from '@/components/shared/sectionStyles';

const Features: React.FC = () => {
   const shouldReduceMotion = useReducedMotion(); // Respect user's motion preferences

   const container = {
      hidden: { opacity: 0 },
      show: {
         opacity: 1,
         transition: {
            staggerChildren: shouldReduceMotion ? 0 : 0.15,
            delayChildren: shouldReduceMotion ? 0 : 0.2,
         },
      },
   };

   return (
      <section className={`${sectionBase} ${sectionSpacing}`}>
         <Container>
            <SectionHeader
               title={
                  <>
                     Enhanced
                     <span className="mt-1 block">
                        <span className="inline-block text-primary">
                           <FullHoverAnimation text="Content Management" />
                        </span>
                     </span>
                  </>
               }
            />
            <motion.div
               variants={container}
               initial="hidden"
               whileInView="show"
               viewport={{ once: true, margin: '-50px' }}
               className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8"
            >
               {FeaturesData.map((feature) => (
                  <FeatureCard data={feature} key={feature.title} />
               ))}
            </motion.div>
         </Container>
      </section>
   );
};

export default Features;
