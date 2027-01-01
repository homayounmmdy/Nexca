'use client';
import { Button, Input, Textarea } from '@nexca/ui';
import { ShareFormType } from '@/types/entities';
import FormHandler from '@/util/handler/FormHandler';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FaRegMessage, FaUser } from 'react-icons/fa6';
import { TfiEmail } from 'react-icons/tfi';
import { usePathname } from 'next/navigation';

/**
 * @typedef {Object} Props - The properties passed to the Form component.
 * @property {string} buttonText - The text to display on the submit button.
 * @property {Object} initialData - The initial data for the form fields.
 * @property {string} API - The API endpoint to submit the form data to.
 */

/**
 * A reusable form component that handles input fields for name, email, and message.
 * It uses a custom FormHandler to manage form state and submission.
 *
 * @param {Props} props - The properties passed to the Form component.
 * @returns {JSX.Element} - The rendered form component.
 */

const Form = ({ buttonText, initialData, API, message }: ShareFormType) => {
   const router = useRouter();
   const pathname = usePathname();
   const [formData, setFormData] = useState(initialData);
   const [canShowNotification, setCanShowNotification] = useState(false);

   // Detect if running as installed PWA and has notification permission
   useEffect(() => {
      const checkPWAAndPermission = () => {
         // Check if installed as PWA
         const isStandalone =
            window.matchMedia('(display-mode: standalone)').matches ||
            (window.navigator as Navigator & { standalone?: boolean }).standalone === true;

         // Check notification permission
         const hasPermission = Notification.permission === 'granted';

         // Only allow notification if both are true
         setCanShowNotification(isStandalone && hasPermission);
      };

      // Run on mount
      checkPWAAndPermission();
   }, []);

   const handler = new FormHandler(setFormData, API, router);

   const showLocalNotification = (msg: string) => {
      if (!canShowNotification) return;

      // Show local notification (no server push needed)
      new Notification('New Message', {
         body: msg,
         icon: '/static/icons/192x192.png',
         badge: '/static/icons/192x192.png',
      });
   };

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      try {
         await handler.submit(e, formData, undefined, pathname, message);

         // ✅ Show local notification only in PWA with permission
         if (formData.message.trim()) {
            showLocalNotification(formData.message);
         }

         setFormData(initialData);
         router.refresh();
      } catch (error) {
         console.error('Form submission failed:', error);
      }
   };

   // Optional: Request notification permission on first interaction (e.g., on form focus)
   // But better to ask after user action (like submit), or in a separate prompt

   return (
      <>
         {handler.isLoading && (
            <span className="loading loading-ring loading-lg absolute"></span>
         )}
         <form className="rounded-xl bg-base-300 p-5" onSubmit={handleSubmit}>
            <div className="mb-6">
               <Input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  color="input-primary"
                  onChange={handler.trakeChange}
                  required={true}
                  style="w-full"
                  icon={<FaUser />}
               />
            </div>
            <div className="mb-6">
               <Input
                  type="email"
                  name="email"
                  color="input-primary"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handler.trakeChange}
                  required={true}
                  style="w-full"
                  icon={<TfiEmail />}
               />
            </div>
            <div className="mb-6">
               <Textarea
                  rows={6}
                  name="message"
                  placeholder="Message"
                  value={formData.message}
                  color="textarea-primary"
                  onChange={handler.trakeChange}
                  required={true}
                  className="w-full"
                  style="w-full"
                  icon={<FaRegMessage />}
               />
            </div>
            <div>
               <Button type="submit" color="btn-primary" className="w-full p-3">
                  {buttonText}
               </Button>
            </div>
         </form>
      </>
   );
};

export default Form;
