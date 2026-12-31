'use client';
import { motion } from 'framer-motion';
import React from 'react';
import { PriceData } from '../data/PriceData';
import PriceItem from './PriceItem';
import { Container } from '@nexca/ui';
import SectionHeader from '@/components/shared/SectionHeader';
import { sectionAlt, sectionSpacing } from '@/components/shared/sectionStyles';

const PriceList = () => {
   const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
         opacity: 1,
         transition: {
            staggerChildren: 0.3,
            delayChildren: 0.2,
         },
      },
   };

   return (
      <section
         className={`relative overflow-hidden ${sectionAlt} ${sectionSpacing}`}
      >
         {/* Soft brand glow */}
         <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-[48rem] max-w-full -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
         />

         <Container className="relative">
            <SectionHeader
               title="Pay once, use forever"
               subtitle="Choose the perfect plan for your needs. Unlock premium features with our one-time payment solution."
            />

            <motion.div
               variants={containerVariants}
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true, amount: 0.2 }}
               className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:gap-8"
            >
               {PriceData.map((item) => (
                  <PriceItem key={item.id} item={item} />
               ))}
            </motion.div>
         </Container>
      </section>
   );
};

export default PriceList;
