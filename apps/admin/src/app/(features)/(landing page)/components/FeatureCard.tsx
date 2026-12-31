'use client';
import { motion, Variants } from 'framer-motion';
import { FeaturesType } from '../types';
import { cardBase, cardHover } from '@/components/shared/sectionStyles';

const FeatureCard = ({ data }: { data: FeaturesType }) => {
   const item: Variants = {
      hidden: {
         opacity: 0,
         y: 40,
      },
      show: {
         opacity: 1,
         y: 0,
         transition: {
            type: 'spring',
            damping: 25,
            stiffness: 120,
         },
      },
   };
   return (
      <motion.div variants={item} className="group relative h-full">
         {/* Card */}
         <div
            className={`relative flex h-full flex-col overflow-hidden p-6 lg:p-8 ${cardBase} ${cardHover}`}
         >
            {/* Item-specific gradient wash on hover */}
            <div
               aria-hidden="true"
               className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${data.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-[0.06]`}
            />

            {/* Icon */}
            <motion.div
               initial={{ scale: 0.6, opacity: 0 }}
               whileInView={{ scale: 1, opacity: 1 }}
               viewport={{ once: true }}
               transition={{
                  duration: 0.5,
                  delay: data.delay,
                  type: 'spring',
                  damping: 15,
               }}
               className="relative mb-6"
            >
               <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15 transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-content">
                  <data.Icon aria-hidden="true" className="h-7 w-7" />
               </div>
            </motion.div>

            {/* Title */}
            <h3 className="relative mb-3 text-xl font-semibold text-base-content transition-colors duration-300 group-hover:text-primary">
               {data.title}
            </h3>

            {/* Description */}
            <p className="relative line-clamp-4 flex-grow text-base leading-relaxed text-base-content/70">
               {data.description}
            </p>

            {/* Accent bar */}
            <div
               aria-hidden="true"
               className="relative mt-6 h-1 w-10 rounded-full bg-primary/30 transition-all duration-500 group-hover:w-20 group-hover:bg-primary"
            />
         </div>
      </motion.div>
   );
};

export default FeatureCard;
