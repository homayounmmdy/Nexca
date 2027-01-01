import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { usePathname } from 'next/navigation';
import { HeaderNavLink } from '@/components/atoms';

// Mock next/navigation
vi.mock('next/navigation', () => ({
   usePathname: vi.fn(),
}));

// Mock next/link
vi.mock('next/link', () => ({
   default: ({
      children,
      href,
      title,
      className,
      ...rest
   }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
      <a
         href={href}
         title={title}
         className={className}
         aria-current={rest['aria-current']}
      >
         {children}
      </a>
   ),
}));

describe('HeaderNavLink', () => {
   const defaultProps = {
      name: 'Home',
      href: '/home',
   };

   beforeEach(() => {
      vi.mocked(usePathname).mockReturnValue('/');
   });

   it('renders with default props', () => {
      render(<HeaderNavLink {...defaultProps} />);

      const link = screen.getByRole('link', { name: 'Home' });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/home');
      expect(link).toHaveAttribute('title', 'Home');
      expect(link).toHaveTextContent('Home');
   });

   it('applies desktop classes by default', () => {
      render(<HeaderNavLink {...defaultProps} />);

      const link = screen.getByRole('link');
      expect(link).toHaveClass(
         'rounded-full',
         'text-base-content/75',
         'hover:bg-primary/10',
         'hover:text-primary',
         'focus-visible:ring-primary',
         'transition-colors',
         'ease-in-out'
      );
   });

   it('applies mobile classes when type is mobile', () => {
      render(<HeaderNavLink {...defaultProps} type="mobile" />);

      const link = screen.getByRole('link');
      expect(link).toHaveClass(
         'block',
         'w-full',
         'border',
         'rounded-xl',
         'border-base-300',
         'text-center',
         'focus-visible:ring-primary'
      );
   });

   describe('active state styling', () => {
      it('applies active desktop classes when pathname matches href', () => {
         vi.mocked(usePathname).mockReturnValue('/home');

         render(<HeaderNavLink {...defaultProps} />);

         const link = screen.getByRole('link');
         expect(link).toHaveClass('bg-primary/10', 'text-primary');
         expect(link).toHaveAttribute('aria-current', 'page');
      });

      it('does not apply active desktop classes when pathname does not match href', () => {
         vi.mocked(usePathname).mockReturnValue('/about');

         render(<HeaderNavLink {...defaultProps} />);

         const link = screen.getByRole('link');
         expect(link).not.toHaveClass('bg-primary/10');
         expect(link).not.toHaveClass('text-primary');
         expect(link).not.toHaveAttribute('aria-current');
      });

      it('applies active mobile classes when pathname matches href', () => {
         vi.mocked(usePathname).mockReturnValue('/home');

         render(<HeaderNavLink {...defaultProps} type="mobile" />);

         const link = screen.getByRole('link');
         expect(link).toHaveClass('bg-primary', 'text-primary-content');
      });

      it('does not apply active mobile classes when pathname does not match href', () => {
         vi.mocked(usePathname).mockReturnValue('/about');

         render(<HeaderNavLink {...defaultProps} type="mobile" />);

         const link = screen.getByRole('link');
         expect(link).not.toHaveClass('bg-primary');
         expect(link).not.toHaveClass('text-primary-content');
      });
   });

   describe('class combinations', () => {
      it('has correct desktop classes when active', () => {
         vi.mocked(usePathname).mockReturnValue('/home');

         render(<HeaderNavLink {...defaultProps} />);

         const link = screen.getByRole('link');
         const expectedClasses = [
            'rounded-full',
            'focus-visible:ring-primary',
            'transition-colors',
            'ease-in-out',
            'bg-primary/10',
            'text-primary',
            'font-semibold',
         ];

         expectedClasses.forEach((className) => {
            expect(link).toHaveClass(className);
         });
      });

      it('has correct mobile classes when active', () => {
         vi.mocked(usePathname).mockReturnValue('/home');

         render(<HeaderNavLink {...defaultProps} type="mobile" />);

         const link = screen.getByRole('link');
         const expectedClasses = [
            'block',
            'w-full',
            'border',
            'rounded-xl',
            'border-primary',
            'text-center',
            'bg-primary',
            'text-primary-content',
         ];

         expectedClasses.forEach((className) => {
            expect(link).toHaveClass(className);
         });
      });
   });

   it('handles different href and name values', () => {
      const props = {
         name: 'About Us',
         href: '/about',
      };

      render(<HeaderNavLink {...props} />);

      const link = screen.getByRole('link', { name: 'About Us' });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', '/about');
      expect(link).toHaveAttribute('title', 'About Us');
   });

   it('matches snapshot for desktop type', () => {
      vi.mocked(usePathname).mockReturnValue('/');

      const { container } = render(<HeaderNavLink {...defaultProps} />);
      expect(container.firstChild).toMatchSnapshot();
   });

   it('matches snapshot for mobile type', () => {
      vi.mocked(usePathname).mockReturnValue('/');

      const { container } = render(
         <HeaderNavLink {...defaultProps} type="mobile" />
      );
      expect(container.firstChild).toMatchSnapshot();
   });

   it('matches snapshot for active desktop state', () => {
      vi.mocked(usePathname).mockReturnValue('/home');

      const { container } = render(<HeaderNavLink {...defaultProps} />);
      expect(container.firstChild).toMatchSnapshot();
   });
});
