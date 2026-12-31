'use client';
import HeroImage from '@/../public/static/Image/Hero.webp';
import { Container } from '@nexca/ui';
import { CTABtn } from '@/components/molecules';
import RouteConfig from '@/config/RouteConfig';
import SiteConfig from '@nexca/config';
import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import React from 'react';

const Hero: React.FC = () => {
   // Simplified animation variants for content
   const contentVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: {
         opacity: 1,
         y: 0,
         transition: { duration: 0.6, staggerChildren: 0.2 },
      },
   };
   const textVariants = {
      hidden: { opacity: 0, y: 20 },
      visible: {
         opacity: 1,
         y: 0,
         transition: { duration: 0.6, staggerChildren: 0.2 },
      },
   };
   // Simplified decorative elements animation
   const decorativeVariants: Variants = {
      hidden: { opacity: 0, scale: 0.8 },
      visible: {
         opacity: 1,
         scale: 1,
         transition: { duration: 1, ease: 'easeOut' },
      },
   };

   // Simplified image animation
   const imageVariants: Variants = {
      hidden: { opacity: 0, x: 50 },
      visible: {
         opacity: 1,
         x: 0,
         transition: { duration: 0.8, ease: 'easeOut' },
      },
   };

   return (
      <section className="bg-hero-glow relative isolate overflow-hidden bg-base-200 pb-16 pt-12 sm:pb-20 lg:pb-24 lg:pt-20">
         {/* Soft indigo -> violet glow orbs */}
         <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
            <motion.span
               variants={decorativeVariants}
               initial="hidden"
               animate="visible"
               className="absolute -left-24 -top-24 aspect-square w-[28rem] rounded-full bg-primary/15 blur-3xl"
               style={{ willChange: 'opacity, transform' }}
            />
            <motion.span
               variants={decorativeVariants}
               initial="hidden"
               animate="visible"
               className="absolute -right-24 top-1/3 aspect-square w-[24rem] rounded-full bg-secondary/15 blur-3xl"
               style={{ willChange: 'opacity, transform' }}
            />
            {/* Fade into the next section */}
            <span className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-base-200" />
         </div>

         <Container>
            <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
               {/* Content */}
               <motion.div
                  variants={contentVariants}
                  initial="hidden"
                  animate="visible"
                  className="relative mx-auto flex max-w-3xl flex-col items-center text-center lg:mx-0 lg:w-1/2 lg:max-w-none lg:flex-1 lg:items-start lg:py-10 lg:text-left"
               >
                  <motion.h1
                     variants={contentVariants}
                     className="text-5xl font-extrabold leading-[1.1] tracking-tight text-base-content md:text-6xl xl:text-7xl"
                  >
                     The content platform{' '}
                     <span className="text-brand-gradient relative inline-block">
                        every team
                        <motion.span
                           aria-hidden="true"
                           initial={{ scaleX: 0 }}
                           animate={{ scaleX: 1 }}
                           transition={{
                              delay: 1.2,
                              duration: 0.8,
                              ease: 'easeOut',
                           }}
                           className="bg-brand-gradient absolute -bottom-1 left-0 h-1.5 w-full rounded-full opacity-80"
                           style={{ transformOrigin: 'left' }}
                        />
                     </span>{' '}
                     loves.
                  </motion.h1>
                  <motion.p
                     variants={textVariants}
                     className="mt-8 max-w-xl text-lg leading-relaxed text-base-content/70 md:text-xl"
                  >
                     {SiteConfig.slogan}
                  </motion.p>
                  <motion.div
                     variants={contentVariants}
                     className="mt-10 flex items-center justify-center gap-3 lg:justify-start"
                  >
                     <CTABtn href={RouteConfig.admin.base}>Admin Demo</CTABtn>
                  </motion.div>
               </motion.div>

               {/* Hero Image */}
               <motion.div
                  variants={imageVariants}
                  initial="hidden"
                  animate="visible"
                  className="group relative mx-auto flex max-w-3xl flex-1 lg:mx-0 lg:h-auto lg:w-1/2 lg:max-w-none"
                  style={{ willChange: 'opacity, transform' }}
               >
                  {/* Glow behind the image */}
                  <div
                     aria-hidden="true"
                     className="bg-brand-gradient absolute -inset-4 -z-10 rounded-[2rem] opacity-20 blur-2xl"
                  />
                  <motion.div
                     aria-hidden="true"
                     initial={{ opacity: 0, scale: 0 }}
                     animate={{ opacity: 1, scale: 1 }}
                     transition={{ delay: 1.4, duration: 0.8 }}
                     className="bg-brand-gradient absolute -right-4 -top-6 z-10 hidden h-14 w-14 rounded-2xl shadow-xl shadow-primary/30 sm:block"
                  />
                  <div className="relative w-full overflow-hidden rounded-3xl border border-base-300 bg-base-100 p-2 shadow-2xl shadow-primary/10 lg:absolute lg:inset-0">
                     <Image
                        src={HeroImage}
                        alt="Websites hero image"
                        width={600}
                        height={533}
                        priority
                        className="max-h-96 w-full rounded-2xl bg-base-300 object-cover transition-transform duration-700 sm:group-hover:scale-[1.03] lg:h-full lg:max-h-none"
                     />
                     {/* Brand tint on hover */}
                     <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                     />
                  </div>
                  <motion.div
                     aria-hidden="true"
                     initial={{ opacity: 0, scale: 0 }}
                     animate={{ opacity: 1, scale: 1 }}
                     transition={{ delay: 1.4, duration: 0.8 }}
                     className="absolute -bottom-5 -left-5 z-10 hidden h-10 w-10 rounded-full bg-accent shadow-lg shadow-accent/40 sm:block"
                  />
               </motion.div>
            </div>
         </Container>
      </section>
   );
};

export default Hero;
