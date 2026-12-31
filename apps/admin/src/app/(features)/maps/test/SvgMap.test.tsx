import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SvgMap from '../components/SvgMap';

describe('SvgMap', () => {
   it('renders the svg-world-maps world map with stable classes', () => {
      const { container } = render(<SvgMap mapType="world" label="World" />);
      const path = container.querySelector('path[data-code="FR"]');
      expect(path).not.toBeNull();
      expect(container.innerHTML).not.toMatch(/state-map-\d+/);
   });

   it('selects enabled regions and ignores disabled ones', () => {
      const onSelect = vi.fn();
      const { container } = render(
         <SvgMap
            mapType="world"
            label="World"
            onRegionSelect={onSelect}
            isRegionEnabled={(code) => code === 'FR'}
            selectedCode="FR"
         />
      );
      const fr = container.querySelector('path[data-code="FR"]')!;
      const us = container.querySelector('path[data-code="US"]')!;

      expect(fr).toHaveAttribute('data-active');
      expect(fr).toHaveAttribute('tabindex', '0');
      expect(us).toHaveAttribute('data-disabled');

      fireEvent.click(us);
      expect(onSelect).not.toHaveBeenCalled();
      fireEvent.click(fr);
      expect(onSelect).toHaveBeenCalledWith({ code: 'FR', name: 'France' });
      fireEvent.keyDown(fr, { key: 'Enter' });
      expect(onSelect).toHaveBeenCalledTimes(2);
   });
});
