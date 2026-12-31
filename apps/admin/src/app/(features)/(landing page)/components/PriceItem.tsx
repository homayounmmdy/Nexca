'use client';
import { motion, useInView } from 'framer-motion';
import React from 'react';
import { IoCheckmarkCircleSharp, IoSparkles } from 'react-icons/io5';
import { MdCancel } from 'react-icons/md';
import { PriceDataType } from '../types';
import { buttonOutline, buttonPrimary, cardBase, cardHover } from '@/components/shared/sectionStyles';

const PriceItem = ({ item }: { item: PriceDataType }) => {
   const cardRef = React.useRef(null);
   const cardInView = useInView(cardRef, { once: true, amount: 0.3 });

   return (
      <motion.div
         ref={cardRef}
         initial={{ opacity: 0, y: 40 }}
         animate={
            cardInView
               ? {
                    opacity: 1,
                    y: 0,
                    transition: {
                       duration: 0.7,
                       delay: item.id * 0.15,
                       ease: [0.25, 0.46, 0.45, 0.94],
                    },
                 }
               : {}
         }
         className="group relative h-full"
      >
         {/* Badge for the highlighted plan */}
         {item.special && (
            <div className="absolute -top-3.5 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 py-1 text-xs font-bold tracking-wide text-primary-content shadow-lg shadow-primary/30">
               <IoSparkles aria-hidden="true" className="h-3.5 w-3.5" />
               MOST POPULAR
            </div>
         )}

         <div
            className={`relative flex h-full flex-col p-6 lg:p-8 ${cardBase} ${cardHover} ${
               item.special
                  ? 'border-primary/50 shadow-xl shadow-primary/15 ring-1 ring-primary/20 md:-my-2 md:py-10'
                  : ''
            }`}
         >
            {item.special && (
               <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-primary/[0.06] to-transparent"
               />
            )}

            <div className="relative z-10 flex w-full flex-1 flex-col">
               {/* Title */}
               <h3
                  className={`text-xl font-semibold ${
                     item.special ? 'text-primary' : 'text-base-content'
                  }`}
               >
                  {item.titr}
               </h3>

               {/* Price */}
               <motion.div
                  className="my-6 flex items-baseline"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={cardInView ? { scale: 1, opacity: 1 } : {}}
                  transition={{
                     delay: item.id * 0.15 + 0.3,
                     duration: 0.5,
                     ease: 'backOut',
                  }}
                  style={{ transformOrigin: 'left' }}
               >
                  <span className="text-5xl font-extrabold tracking-tight text-base-content">
                     $0
                  </span>
                  <span className="ml-2 text-base text-base-content/60">
                     /month
                  </span>
               </motion.div>

               {/* Description */}
               <p className="mb-8 leading-relaxed text-base-content/70">
                  {item.description}
               </p>

               {/* CTA Button */}
               <button
                  type="button"
                  className={item.special ? buttonPrimary : buttonOutline}
               >
                  Get Started
               </button>

               {/* Features list */}
               <ul className="mt-8 flex-1 space-y-3 border-t border-base-300 pt-6">
                  {item.features.map((feature) => (
                     <li key={feature.id} className="flex items-center gap-3">
                        {feature.mark ? (
                           <IoCheckmarkCircleSharp
                              aria-label="Included"
                              className="shrink-0 text-success"
                              size={22}
                           />
                        ) : (
                           <MdCancel
                              aria-label="Not included"
                              className="shrink-0 text-base-content/30"
                              size={22}
                           />
                        )}
                        <span
                           className={`text-sm ${
                              feature.mark
                                 ? 'text-base-content/80'
                                 : 'text-base-content/45 line-through'
                           }`}
                        >
                           {feature.name}
                        </span>
                     </li>
                  ))}
               </ul>
            </div>
         </div>
      </motion.div>
   );
};

export default PriceItem;
