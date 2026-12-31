'use client';
import { createMap } from 'svg-world-maps';
import type { MapType } from 'svg-world-maps/dist/types';
import React, { useEffect, useId, useMemo, useRef, useState } from 'react';

export interface MapRegion {
   code: string;
   name: string;
}

interface Props {
   /** svg-world-maps map key ("world" or a map registered with registerMapData). */
   mapType: MapType;
   /** Accessible name of the whole map. */
   label: string;
   /** Called when an enabled region is clicked or activated with the keyboard. */
   onRegionSelect?: (region: MapRegion) => void;
   /** Region drawn as selected (all of its paths). */
   selectedCode?: string | null;
   /** Regions that react to hover / click. Defaults to every region. */
   isRegionEnabled?: (code: string) => boolean;
   /** Tooltip text for a region; defaults to its name. */
   tooltip?: (region: MapRegion, enabled: boolean) => React.ReactNode;
   className?: string;
}

/**
 * Renders an svg-world-maps map with the nexca look.
 *
 * `createMap` returns a plain SVG string (no DOM access), so this renders on
 * the server too. Its per-instance class (`state-map-<n>`, from a module-level
 * counter) is swapped for one derived from `useId`, which is identical on the
 * server and the client, so hydration matches.
 *
 * Colours come from the daisyUI theme in `maps.css`; hover uses
 * `var(--color-primary)` through the package's own `hoverColor` option.
 */
const SvgMap = ({
   mapType,
   label,
   onRegionSelect,
   selectedCode,
   isRegionEnabled,
   tooltip,
   className = '',
}: Props) => {
   const containerRef = useRef<HTMLDivElement>(null);
   const reactId = useId();
   const stateClass = `swm-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
   const [hovered, setHovered] = useState<{
      region: MapRegion;
      enabled: boolean;
      x: number;
      y: number;
   } | null>(null);

   const markup = useMemo(
      () =>
         createMap(mapType, {
            background: '#e0e7ff',
            borders: '#ffffff',
            hoverColor: 'var(--color-primary)',
            showTooltip: false,
            showLabels: false,
         }).replace(/state-map-\d+/g, stateClass),
      [mapType, stateClass]
   );

   // Mark disabled regions and make enabled ones keyboard-reachable.
   useEffect(() => {
      const root = containerRef.current;
      if (!root) return;
      const firstPaths = new Set<string>();
      root.querySelectorAll<SVGPathElement>('path[data-code]').forEach((path) => {
         const code = path.dataset.code!;
         const enabled = isRegionEnabled ? isRegionEnabled(code) : true;
         path.toggleAttribute('data-disabled', !enabled);
         // One tab stop per region, on its first path.
         if (enabled && onRegionSelect && !firstPaths.has(code)) {
            firstPaths.add(code);
            path.setAttribute('tabindex', '0');
            path.setAttribute('role', 'button');
            path.setAttribute('aria-label', path.dataset.name ?? code);
         } else {
            path.removeAttribute('tabindex');
            path.removeAttribute('role');
            path.removeAttribute('aria-label');
         }
      });
   }, [markup, isRegionEnabled, onRegionSelect]);

   // Highlight the selected region.
   useEffect(() => {
      const root = containerRef.current;
      if (!root) return;
      root.querySelectorAll<SVGPathElement>('path[data-code]').forEach((path) => {
         const active = !!selectedCode && path.dataset.code === selectedCode;
         path.toggleAttribute('data-active', active);
         if (path.hasAttribute('role')) {
            path.setAttribute('aria-pressed', String(active));
         }
      });
   }, [markup, selectedCode]);

   const regionFromEvent = (target: EventTarget | null) => {
      const path = (target as Element | null)?.closest?.('path[data-code]') as
         | SVGPathElement
         | null;
      if (!path) return null;
      const code = path.dataset.code!;
      return {
         region: { code, name: path.dataset.name ?? code },
         enabled: isRegionEnabled ? isRegionEnabled(code) : true,
      };
   };

   const select = (target: EventTarget | null) => {
      const hit = regionFromEvent(target);
      if (hit?.enabled) onRegionSelect?.(hit.region);
   };

   const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const hit = regionFromEvent(e.target);
      const box = containerRef.current?.getBoundingClientRect();
      if (!hit || !box || e.pointerType === 'touch') {
         setHovered(null);
         return;
      }
      setHovered({ ...hit, x: e.clientX - box.left, y: e.clientY - box.top });
   };

   const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
         if (regionFromEvent(e.target)) {
            e.preventDefault();
            select(e.target);
         }
      }
   };

   return (
      <div className={`relative ${className}`}>
         <div
            ref={containerRef}
            role="group"
            aria-label={label}
            className="nexca-map"
            data-interactive={onRegionSelect ? 'true' : undefined}
            onClick={(e) => select(e.target)}
            onKeyDown={handleKeyDown}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setHovered(null)}
            dangerouslySetInnerHTML={{ __html: markup }}
         />
         {hovered && (
            <div
               role="tooltip"
               className="nexca-map-tooltip"
               style={{ left: hovered.x, top: hovered.y }}
            >
               {tooltip
                  ? tooltip(hovered.region, hovered.enabled)
                  : hovered.region.name}
            </div>
         )}
      </div>
   );
};

export default SvgMap;
