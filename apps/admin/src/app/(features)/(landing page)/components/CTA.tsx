import { Container } from '@nexca/ui';
import { CTABtn } from '@/components/molecules';
import Image from 'next/image';
import { sectionAlt, sectionSpacing } from '@/components/shared/sectionStyles';

const avatarClass =
   'rounded-full border-4 border-base-100 object-cover shadow-md ring-2 ring-primary/40';

const RouteConfig = {
   admin: {
      base: '/admin',
   },
};

// User avatar data with placeholder images
const users = [
   { id: 1, delay: '0ms' },
   { id: 2, delay: '200ms' },
   { id: 3, delay: '400ms' },
   { id: 4, delay: '600ms' },
   { id: 5, delay: '800ms' },
];

function CTA() {
   return (
      <section
         className={`relative w-full overflow-hidden ${sectionAlt} ${sectionSpacing}`}
      >
         <Container className="relative z-10">
            <div className="relative isolate overflow-hidden rounded-3xl border border-base-300 bg-base-100 px-6 py-14 shadow-xl shadow-primary/5 sm:px-12 lg:py-20">
               {/* Soft brand glow inside the panel */}
               <div
                  aria-hidden="true"
                  className="bg-hero-glow pointer-events-none absolute inset-0 -z-10"
               />
               <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
               />

               <div className="relative space-y-6 text-center">
                  <div className="relative mx-auto inline-flex w-full items-end justify-center text-center">
                     <Image
                        src="https://avatar.iran.liara.run/public/9"
                        width={48}
                        height={48}
                        alt=""
                        className={`absolute ml-6 h-12 w-12 translate-x-24 transform md:h-16 md:w-16 ${avatarClass}`}
                     />
                     <Image
                        src="https://avatar.iran.liara.run/public/64"
                        width={48}
                        height={48}
                        alt=""
                        className={`absolute -ml-6 h-12 w-12 -translate-x-24 transform md:h-16 md:w-16 ${avatarClass}`}
                     />
                     <Image
                        src="https://avatar.iran.liara.run/public/13"
                        width={48}
                        height={48}
                        alt=""
                        className={`absolute h-16 w-16 -translate-x-16 transform md:h-20 md:w-20 ${avatarClass}`}
                     />
                     <Image
                        src="https://avatar.iran.liara.run/public/60"
                        width={48}
                        height={48}
                        alt=""
                        className={`absolute h-16 w-16 translate-x-16 transform md:h-20 md:w-20 ${avatarClass}`}
                     />
                     <Image
                        src="https://avatar.iran.liara.run/public/15"
                        width={48}
                        height={48}
                        alt=""
                        className={`relative h-20 w-20 md:h-24 md:w-24 ${avatarClass}`}
                     />
                  </div>
                  {/* Main heading with text animations */}
                  <div className="animate-fade-in-up animation-delay-400">
                     <h2 className="text-4xl font-extrabold tracking-tight text-base-content sm:text-5xl lg:text-6xl">
                        <span className="block">Discover your</span>
                        <span className="relative mt-2 block">
                           <span className="text-brand-gradient">potential</span>
                           <span className="relative ml-3 inline-block">
                              {/* Animated underline */}
                              <svg
                                 aria-hidden="true"
                                 className="animate-draw-line absolute -bottom-1 left-0 h-4 w-full text-secondary/70"
                                 viewBox="0 0 410 18"
                                 xmlns="http://www.w3.org/2000/svg"
                              >
                                 <path
                                    d="M6 6.4c16.8 16.8 380.8-11.2 397.6 5.602"
                                    stroke="currentColor"
                                    strokeWidth="3"
                                    fill="none"
                                    strokeLinecap="round"
                                    className="animate-dash"
                                 />
                              </svg>
                              <span className="relative text-primary">
                                 with us
                              </span>
                           </span>
                        </span>
                     </h2>
                  </div>

                  {/* Description with typewriter effect */}
                  <div className="animate-fade-in-up animation-delay-600">
                     <p className="mx-auto max-w-2xl text-lg leading-relaxed text-base-content/70 sm:text-xl">
                        <span className="animate-typewriter inline-block">
                           Sign up now and experience the difference in just
                           one week
                        </span>
                     </p>
                  </div>

                  {/* CTA Button with enhanced animations */}
                  <div className="animate-fade-in-up animation-delay-800 pt-2">
                     <CTABtn href={RouteConfig.admin.base}>Admin Demo</CTABtn>
                  </div>

                  {/* Trust indicators */}
                  <div className="animate-fade-in-up animation-delay-1000 hidden pt-4 lg:block">
                     <div className="flex flex-col items-center justify-center gap-8 text-sm font-medium text-base-content/70 sm:flex-row">
                        <div className="flex items-center gap-2">
                           <div className="h-2 w-2 animate-pulse rounded-full bg-success"></div>
                           <span>Trusted by 10,000+ users</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className="animation-delay-300 h-2 w-2 animate-pulse rounded-full bg-info"></div>
                           <span>Free trial</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <div className="animation-delay-600 h-2 w-2 animate-pulse rounded-full bg-secondary"></div>
                           <span>No credit card required</span>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </Container>

         {/* Inline styles for animations */}
         <style>{`
                @keyframes blob {
                    0%, 100% { transform: translate(0px, 0px) scale(1); }
                    33% { transform: translate(30px, -50px) scale(1.1); }
                    66% { transform: translate(-20px, 20px) scale(0.9); }
                }
                
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                
                @keyframes fade-in-up {
                    0% { opacity: 0; transform: translateY(30px); }
                    100% { opacity: 1; transform: translateY(0); }
                }
                
                @keyframes gradient-x {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                
                @keyframes draw-line {
                    0% { stroke-dasharray: 0 1000; }
                    100% { stroke-dasharray: 1000 0; }
                }
                
                @keyframes dash {
                    0% { stroke-dashoffset: 1000; }
                    100% { stroke-dashoffset: 0; }
                }
                
                @keyframes typewriter {
                    0% { width: 0; }
                    100% { width: 100%; }
                }
                
                .animate-blob { animation: blob 7s infinite; }
                .animate-float { animation: float 3s ease-in-out infinite; }
                .animate-fade-in-up { animation: fade-in-up 0.8s ease-out forwards; }
                .animate-gradient-x { 
                    background-size: 200% auto;
                    animation: gradient-x 3s ease infinite; 
                }
                .animate-draw-line { animation: draw-line 2s ease-out 1s forwards; }
                .animate-dash { 
                    stroke-dasharray: 1000;
                    stroke-dashoffset: 1000;
                    animation: dash 2s ease-out 1s forwards;
                }
                .animate-typewriter { 
                    overflow: hidden;
                    white-space: nowrap;
                    animation: typewriter 2s steps(50) 1.5s forwards;
                    width: 0;
                }
                
                .animation-delay-200 { animation-delay: 200ms; }
                .animation-delay-300 { animation-delay: 300ms; }
                .animation-delay-400 { animation-delay: 400ms; }
                .animation-delay-600 { animation-delay: 600ms; }
                .animation-delay-800 { animation-delay: 800ms; }
                .animation-delay-1000 { animation-delay: 1000ms; }
                .animation-delay-2000 { animation-delay: 2000ms; }
                .animation-delay-4000 { animation-delay: 4000ms; }
                
                @media (max-width: 640px) {
                    .animate-typewriter {
                        white-space: normal;
                        width: auto;
                        animation: fade-in-up 0.8s ease-out forwards;
                    }
                    
                    .relative.flex.justify-center {
                        transform: scale(0.8);
                    }
                }
            `}</style>
      </section>
   );
}

export default CTA;
