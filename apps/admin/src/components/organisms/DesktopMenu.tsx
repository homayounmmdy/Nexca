"use client";
import { HeaderMenuConfigType } from "@/types/entities";
import { HeaderNavLink } from "../atoms";
import { MenuChildren } from "../molecules";
import MapMenu from "./MapMenu";
import ServicesMenu from "./ServicesMenu";

const DesktopMenu = ({ nav }: { nav: HeaderMenuConfigType[] }) => {
  // The --menu-active-* overrides keep daisyUI's active/pressed menu state
  // (aria-current, :active) on the primary tint instead of the neutral colour.
  return (
    <ul className="menu menu-horizontal items-center gap-0.5 p-0 [--menu-active-bg:color-mix(in_oklab,var(--color-primary)_10%,transparent)] [--menu-active-fg:var(--color-primary)]">
      {nav?.map((item: HeaderMenuConfigType) => {
        return (
          <li
            key={`desktop_menu_item_${item.id}`}
            className="group static py-2 xl:px-0.5"
          >
            <HeaderNavLink name={item.name} href={item.link} />
            {item.children && (
              <MenuChildren type="desktop">{item.children}</MenuChildren>
            )}
          </li>
        );
      })}

      <ServicesMenu />

      <MapMenu />
    </ul>
  );
};

export default DesktopMenu;
