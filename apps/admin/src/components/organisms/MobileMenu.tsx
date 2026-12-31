"use client";
import { GitHubBtn, MenuChildren } from "@/components/molecules";
import { HeaderMenuConfigType } from "@/types/entities";
import { useState } from "react";
import { HeaderNavLink } from "../atoms";
import MapMenu from "./MapMenu";
import ServicesMenu from "./ServicesMenu";

const MobileMenu = ({ nav }: { nav: HeaderMenuConfigType[] }) => {
  const [activeId, setActiveId] = useState<number | null>(null);

  const toggleItem = (id: number) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <nav
      id="mobile-menu"
      aria-label="Mobile navigation"
      className="fixed left-0 top-[80px] z-50 mx-auto h-[calc(100dvh-80px)] w-[90%] rounded-br-2xl border-r border-b border-base-300/70 bg-base-100/90 shadow-2xl shadow-base-content/10 backdrop-blur-xl backdrop-saturate-150 sm:w-[70%] md:w-[60%] lg:hidden"
    >
      <ul className="flex h-full flex-col items-center gap-3 overflow-y-auto px-2 pb-24 pt-5 lg:hidden">
        {nav?.map((item) => {
          return (
            <li
              key={`mobile_menu_item_${item.id}`}
              onClick={() => item.children && toggleItem(item.id)}
              className="mx-1 w-3/4"
            >
              <HeaderNavLink name={item.name} href={item.link} type="mobile" />
              {item.children && (
                <MenuChildren type="mobile" id={item.id} active={activeId}>
                  {item.children}
                </MenuChildren>
              )}
            </li>
          );
        })}

        <ServicesMenu type="mobile" />
        <MapMenu type="mobile" />
        <li
          className="flex items-center gap-3 pt-2"
          key={`mobile_menu_item_starter`}
        >
          <GitHubBtn />
        </li>
      </ul>
    </nav>
  );
};

export default MobileMenu;
