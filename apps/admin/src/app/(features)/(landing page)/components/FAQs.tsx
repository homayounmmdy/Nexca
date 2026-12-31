'use client';
import { Container } from '@nexca/ui';
import { CollapseType } from '@/types/entities';
import { motion, Variants } from 'framer-motion';
import React, { useState } from 'react';
import Collapse from './Collapse';
import SectionHeader from '@/components/shared/SectionHeader';
import { sectionAlt, sectionSpacing } from '@/components/shared/sectionStyles';

const FQAs: React.FC = () => {
   const [openId, setOpenId] = useState<number | null>(null);

   const handleToggle = (id: number) => {
      setOpenId((prevId) => (prevId === id ? null : id));
   };
   const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
         opacity: 1,
         transition: {
            staggerChildren: 0.08,
            duration: 0.6,
         },
      },
   };

   const itemVariants: Variants = {
      hidden: { opacity: 0, y: 20 },
      visible: {
         opacity: 1,
         y: 0,
         transition: {
            duration: 0.45,
            ease: 'easeOut',
         },
      },
   };

   return (
      <section
         className={`relative overflow-hidden ${sectionAlt} ${sectionSpacing}`}
         id="FAQs"
      >
         {/* Soft brand glow */}
         <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl"
         />
         <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-secondary/10 blur-3xl"
         />

         <Container className="relative">
            <SectionHeader
               eyebrow="Frequently asked questions"
               title={
                  <>
                     Got questions?{' '}
                     <span className="text-primary">We are here to help!</span>
                  </>
               }
            />

            <motion.div
               className="mx-auto max-w-3xl"
               variants={containerVariants}
               initial="hidden"
               whileInView="visible"
               viewport={{ once: true }}
            >
               <div className="space-y-4">
                  {questions.map((question, index) => (
                     <motion.div
                        key={question.id}
                        variants={itemVariants}
                        custom={index}
                     >
                        <Collapse
                           data={question}
                           isOpen={openId === question.id}
                           onToggle={() => handleToggle(question.id)}
                        />
                     </motion.div>
                  ))}
               </div>
            </motion.div>
         </Container>
      </section>
   );
};

const questions: CollapseType[] = [
   {
      id: 1,
      label: 'What is Nexca?',
      body: 'Nexca is a modern, open-source CMS admin panel built with Next.js, TailwindCSS, and MongoDB. It helps content creators and developers manage posts, sections, and more all from a user-friendly interface.',
   },
   {
      id: 2,
      label: 'What can I do with Nexca?',
      body: 'With Nexca, you can create and manage posts, assign them to custom sections, preview them, send into world map, send to variates templates, manage newsletters.',
   },
   {
      id: 3,
      label: 'How do I set up Nexca locally?',
      body: '1. Clone the GitHub repository.\n2. Run npm install or yarn to install dependencies.\n3. Rename .env.sample to .env.local and fill in your environment variables.\n4. Run npm run dev to start the development server.\n5. Access the admin panel at http://localhost:3000/admin.',
   },
   {
      id: 4,
      label: 'How do I configure environment variables?',
      body: 'Rename the .env.sample file to .env.local. Fill in your MongoDB URI, admin credentials, and other necessary variables based on your hosting provider or local setup.',
   },
   {
      id: 5,
      label: 'What are the system requirements?',
      body: 'To run Nexca, you need:\n- Node.js v18 or higher\n- A MongoDB database (local or cloud) also sometimes you can work with cash and do not need to setup database and simulate that throughout cash\n- A browser for accessing the admin interface\n\nOptional but recommended: Git, VSCode, and a deployment platform like Vercel.',
   },
   {
      id: 6,
      label: 'Is Nexca mobile responsive?',
      body: 'Yes. Nexca is built with TailwindCSS and is fully responsive across devices, including tablets and smartphones.',
   },
   {
      id: 7,
      label: 'How do I deploy Nexca?',
      body: 'You can deploy Nexca to Vercel, Netlify, or any server that supports Node.js. Just connect your repository, set the environment variables, and build the project.',
   },
   {
      id: 8,
      label: 'Is Nexca free to use?',
      body: 'Yes. Nexca is open-source and completely free. You can contribute to its development or fork it to build your own custom CMS.',
   },
];

export default FQAs;
