'use client';
import { Input } from '@nexca/ui';
import { CollapseType } from '@/types/entities';
import { AnimatePresence, motion, Variants } from 'framer-motion';
import React from 'react';
import { IoChevronDown } from 'react-icons/io5';

interface Props {
   data: CollapseType;
   isOpen: boolean;
   onToggle: () => void;
}

const Collapse: React.FC<Props> = ({ data, isOpen, onToggle }: Props) => {
   const contentVariants: Variants = {
      closed: {
         opacity: 0,
         height: 0,
         transition: {
            duration: 0.3,
            ease: 'easeInOut',
         },
      },
      open: {
         opacity: 1,
         height: 'auto',
         transition: {
            duration: 0.4,
            ease: 'easeOut',
         },
      },
   };

   const iconVariants = {
      closed: { rotate: 0 },
      open: { rotate: 180 },
   };

   const buttonId = `nexca-question-button-${data.id}`;
   const panelId = `nexca-question-panel-${data.id}`;

   return (
      <motion.div
         className={`group relative overflow-hidden rounded-2xl border bg-base-100 transition-all duration-300 ${
            isOpen
               ? 'border-primary/40 shadow-lg shadow-primary/10 ring-1 ring-primary/10'
               : 'border-base-300 shadow-sm shadow-base-content/5 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md hover:shadow-primary/10'
         }`}
         layout
      >
         {/* Primary accent on the left edge when open */}
         <span
            aria-hidden="true"
            className={`absolute inset-y-0 left-0 w-1 bg-primary transition-opacity duration-300 ${
               isOpen ? 'opacity-100' : 'opacity-0'
            }`}
         />

         <div className="relative">
            {/* Hidden radio input kept for form semantics */}
            <Input
               id={`nexca-question-${data.id}`}
               type="radio"
               name="my-accordion-4"
               className="sr-only"
               checked={isOpen}
               onChange={onToggle}
               tabIndex={-1}
               aria-hidden="true"
            />

            {/* Clickable header */}
            <h3 className="m-0">
               <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={onToggle}
                  className="flex w-full cursor-pointer select-none items-center justify-between gap-4 rounded-2xl p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:p-6"
               >
                  <span
                     className={`text-base font-semibold leading-snug transition-colors duration-200 sm:text-lg ${
                        isOpen
                           ? 'text-primary'
                           : 'text-base-content group-hover:text-primary'
                     }`}
                  >
                     {data.label}
                  </span>

                  <motion.span
                     aria-hidden="true"
                     className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isOpen
                           ? 'bg-primary text-primary-content'
                           : 'bg-primary/10 text-primary'
                     }`}
                     variants={iconVariants}
                     animate={isOpen ? 'open' : 'closed'}
                     transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                     <IoChevronDown className="h-4 w-4" />
                  </motion.span>
               </button>
            </h3>

            {/* Animated content */}
            <AnimatePresence initial={false}>
               {isOpen && (
                  <motion.div
                     id={panelId}
                     role="region"
                     aria-labelledby={buttonId}
                     variants={contentVariants}
                     initial="closed"
                     animate="open"
                     exit="closed"
                     className="overflow-hidden"
                  >
                     <motion.div
                        className="px-5 pb-6 sm:px-6"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ delay: 0.1, duration: 0.3 }}
                     >
                        <div className="mb-4 h-px w-full bg-base-300" />

                        <div className="whitespace-pre-line text-sm leading-relaxed text-base-content/70 sm:text-base">
                           {data.body}
                        </div>
                     </motion.div>
                  </motion.div>
               )}
            </AnimatePresence>
         </div>
      </motion.div>
   );
};

export default Collapse;
