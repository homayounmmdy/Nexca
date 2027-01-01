import { ChangeEvent, Dispatch, SetStateAction } from 'react';
import toast from 'react-hot-toast';

import type { CategoryType } from '@/types/CashTypes';

/** The subset of the Next.js app router that FormHandler relies on. */
export interface FormRouter {
   refresh: () => void;
   push: (href: string) => void;
}

type FormFieldElement =
   | HTMLInputElement
   | HTMLTextAreaElement
   | HTMLSelectElement;

type WithCategories = { categories: CategoryType[] };

/**
 * A class that handles form operations and interactions.
 */
class FormHandler<T extends object = Record<string, unknown>> {
   private loading: boolean = false;

   /**
    * Constructs a new FormHandler.
    * @para m setForm - Functionto update form state.
    * @param API_URL - The API endpoint URL.
    * @param router - Router object for navigation.
    */
   constructor(
      private setForm: Dispatch<SetStateAction<T>>,
      private API_URL: string,
      private router: FormRouter
   ) {}

   /**
    * Handles change events for form inputs.
    * @param e - The change event.
    */
   trakeChange = (e: ChangeEvent<FormFieldElement>) => {
      const { name, value } = e.target;
      this.setForm((prevState) => ({
         ...prevState,
         [name]: value,
      }));
   };

   /**
    * Handles changes to the body content.
    * @param content - The new content value.
    */
   trakeBodyChanges = (content: string) => {
      this.setForm((prevState) => ({
         ...prevState,
         body: content,
      }));
   };

   /**
    * Submits the form data via an API call.
    * @param e - The form event.
    * @param formData - Data to be submitted.
    * @param id - Optional ID to determine edit mode.
    * @param route - where redirect user after submit form.
    * @param message - you can set custom message after update or create new things
    */
   async submit(
      e: React.FormEvent<HTMLFormElement>,
      formData: unknown,
      id?: string,
      route?: string,
      message?: { create?: string; update?: string }
   ) {
      e.preventDefault();
      const EDITMODE = !id ? false : id !== 'new';
      this.loading = true;
      const url = EDITMODE ? `${this.API_URL}/${id}` : `${this.API_URL}`;
      const method = EDITMODE ? 'PUT' : 'POST';
      const headers = { 'Content-Type': 'application/json' };

      const res = await fetch(url, {
         method,
         headers,
         body: JSON.stringify({ formData }),
      });

      const successMsg = EDITMODE
         ? (message?.update ?? 'Item updated successfully')
         : (message?.create ?? 'Submitted successfully');

      if (res.ok) {
         this.loading = false;
         toast.success(successMsg);
         this.router.refresh();
         this.router.push(route ?? '/admin');
      } else {
         this.loading = false;
         toast.error('Something went wrong');
         throw new Error(`Failed to ${EDITMODE ? 'update' : 'create'}`);
      }
   }

   /**
    * Adds a new category to the form.
    * @param categoryInput - The category name input.
    * @param setCategoryInput - Function to reset category input.
    */
   addCategory = (
      categoryInput: string,
      setCategoryInput: Dispatch<SetStateAction<string>>
   ) => {
      if (!categoryInput.trim()) {
         toast.error('name for the category is required');
         return;
      }

      const newCategory = {
         id: Date.now(),
         name: categoryInput,
      };

      this.setForm((prevState) => ({
         ...prevState,
         categories: [
            ...((prevState as T & WithCategories).categories ?? []),
            newCategory,
         ],
      }));
      setCategoryInput(''); // Clear the input field
      toast.success('Category added successfully');
   };

   /**
    * Handles changes to a specific category.
    * @param e - The change event.
    * @param id - The ID of the category being changed.
    */
   CategoryChanges = (e: React.ChangeEvent<HTMLInputElement>, id: number) => {
      const { value } = e.target;
      this.setForm((prevState) => ({
         ...prevState,
         categories: (prevState as T & WithCategories).categories.map((cat) =>
            cat.id === id ? { ...cat, name: value } : cat
         ),
      }));
   };

   /**
    * Removes a category from the form.
    * @param id - The ID of the category to be removed.
    */
   removeCategory = (id: number) => {
      this.setForm((prevState) => ({
         ...prevState,
         categories: (prevState as T & WithCategories).categories.filter(
            (cat) => cat.id !== id
         ),
      }));
   };

   /**
    * Getter for the loading state.
    * @returns {boolean} - The current loading state.
    */
   get isLoading(): boolean {
      return this.loading;
   }
}

export default FormHandler;
