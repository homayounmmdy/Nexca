'use client';
import React, { useState, useEffect } from 'react';
import { BiArrowToTop, BiBookOpen } from 'react-icons/bi';
import { IoMdClose } from 'react-icons/io';
import { IoSparkles } from 'react-icons/io5';

function Popup() {
   const [isVisible, setIsVisible] = useState(false);
   const [isAnimating, setIsAnimating] = useState(false);

   // Show popup when page is fully loaded
   useEffect(() => {
      const handleLoad = () => {
         setIsVisible(true);
         setIsAnimating(true);
      };

      // Check if page is already loaded
      if (document.readyState === 'complete') {
         handleLoad();
      } else {
         window.addEventListener('load', handleLoad);
         return () => window.removeEventListener('load', handleLoad);
      }
   }, []);

   const handleClose = () => {
      setIsAnimating(false);
      setTimeout(() => {
         setIsVisible(false);
      }, 300);
   };

   const handleLinkClick = () => {
      window.open('https://nexca-docs.vercel.app/', '_blank');
      handleClose();
   };

   if (!isVisible) return null;

   return (
      <>
         {/* Backdrop overlay */}
         <div
            className={`fixed inset-0 z-40 bg-base-content/20 backdrop-blur-sm transition-opacity duration-300 ${
               isAnimating ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={handleClose}
         />

         {/* Popup container */}
         <div className="fixed inset-0 z-50 pointer-events-none">
            <div
               role="dialog"
               aria-labelledby="nexca-docs-popup-title"
               className={`absolute bottom-6 left-6 pointer-events-auto transform transition-all duration-500 ease-out ${
                  isAnimating
                     ? 'translate-x-0 translate-y-0 opacity-100 scale-100'
                     : '-translate-x-full translate-y-8 opacity-0 scale-95'
               }`}
            >
               {/* Main popup card */}
               <div className="relative max-w-sm w-80">
                  {/* Glow effect */}
                  <div
                     aria-hidden="true"
                     className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-primary/25 to-secondary/25 blur-xl"
                  ></div>

                  {/* Card background (glass) */}
                  <div className="glass-surface relative overflow-hidden rounded-2xl border shadow-2xl shadow-primary/10">
                     {/* Brand hairline */}
                     <div
                        aria-hidden="true"
                        className="bg-brand-gradient absolute inset-x-0 top-0 h-1"
                     ></div>

                     {/* Content */}
                     <div className="relative z-10 p-6">
                        {/* Header with close button */}
                        <div className="flex items-start justify-between mb-4">
                           <div className="flex items-center gap-3">
                              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
                                 <BiBookOpen
                                    aria-hidden="true"
                                    className="w-6 h-6"
                                 />
                              </div>
                              <div>
                                 <div className="flex items-center gap-2 mb-1">
                                    <IoSparkles
                                       aria-hidden="true"
                                       className="w-4 h-4 text-warning animate-spin-slow"
                                    />
                                    <span className="text-xs font-semibold text-primary uppercase tracking-widest">
                                       Level Up
                                    </span>
                                 </div>
                                 <h3
                                    id="nexca-docs-popup-title"
                                    className="text-lg font-bold text-base-content"
                                 >
                                    Know about Nexca
                                 </h3>
                              </div>
                           </div>

                           {/* Close button */}
                           <button
                              type="button"
                              aria-label="Close"
                              onClick={handleClose}
                              className="group flex cursor-pointer items-center justify-center w-8 h-8 rounded-lg text-base-content/60 transition-colors duration-200 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                           >
                              <IoMdClose className="w-4 h-4" />
                           </button>
                        </div>

                        {/* Description */}
                        <p className="text-base-content/70 text-sm leading-relaxed mb-6">
                           Explore comprehensive documentation guides to master
                           Nexca is powerful features and unlock your full
                           potential.
                        </p>

                        {/* CTA Button */}
                        <button
                           type="button"
                           onClick={handleLinkClick}
                           className="btn btn-primary group h-11 w-full rounded-xl text-sm font-semibold shadow-md shadow-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base-100"
                        >
                           <span className="flex items-center gap-2">
                              Visit Nexca Docs
                              <BiArrowToTop className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                           </span>
                        </button>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <style jsx>{`
            @keyframes gradient-x {
               0%,
               100% {
                  background-position: 0% 50%;
               }
               50% {
                  background-position: 100% 50%;
               }
            }

            @keyframes spin-slow {
               from {
                  transform: rotate(0deg);
               }
               to {
                  transform: rotate(360deg);
               }
            }

            .animate-gradient-x {
               background-size: 200% 200%;
               animation: gradient-x 3s ease infinite;
            }
            .animate-spin-slow {
               animation: spin-slow 3s linear infinite;
            }

            .animation-delay-300 {
               animation-delay: 300ms;
            }
            .animation-delay-600 {
               animation-delay: 600ms;
            }
            .animation-delay-900 {
               animation-delay: 900ms;
            }
            .animation-delay-1000 {
               animation-delay: 1000ms;
            }
            .animation-delay-2000 {
               animation-delay: 2000ms;
            }

            @media (max-width: 640px) {
               .fixed.inset-0 > div {
                  bottom: 1rem !important;
                  left: 1rem !important;
                  right: 1rem !important;
                  width: auto !important;
                  max-width: none !important;
               }
            }
         `}</style>
      </>
   );
}

export default Popup;
