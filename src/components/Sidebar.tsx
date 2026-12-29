"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Logo } from "./brand-visuals";
import { navItems } from "@/utils/dashboard/navItems";
import { LogOut, TextAlignJustify } from "lucide-react";

const Sidebar = () => {
  let pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    console.log(mediaQuery);

    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  if (
    pathname.includes("/open-account") ||
    pathname.includes("/account-details")
  ) {
    pathname = "/";
  }
  return (
    <>
      {/* Background overlay */}
      {isMenuOpen && (
        <button
          aria-label="Close sidebar"
          onClick={() => setIsMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`${isMenuOpen ? "translate-x-0" : "-translate-x-full"} bg-forest px-4.5 py-7 flex flex-col gap-7 fixed inset-y-0 left-0 md:sticky md:translate-x-0 z-50 duration-300 overflow-y-auto scrollbar-none`}
      >
        <Logo className="text-white flex items-center" />
        <nav className="grid gap-1 text-[#CFE1D8]">
          {navItems.map((navItem) => {
            const Icon = navItem.icon;

            const isActive =
              pathname === navItem.href ||
              (pathname.startsWith(navItem.href) && navItem.href !== "/");

            return (
              <Link
                key={navItem.name}
                href={navItem.href}
                className={`flex items-center gap-3 px-2.75 py-3 rounded-input ${isActive ? "text-gold-ink bg-gold font-semibold" : "font-medium"}`}
              >
                <Icon />
                {navItem.name}
              </Link>
            );
          })}
        </nav>
        <button className="mt-auto flex items-center gap-3 px-2.75 py-3 rounded-input font-medium text-[#CFE1D8] cursor-pointer hover:bg-gold hover:text-gold-ink hover:font-semibold ">
          <LogOut className="rotate-180" />
          Log out
        </button>
      </aside>

      <div className="block md:hidden pt-[clamp(1.25rem,4vw,3.5rem)] pl-[clamp(1.25rem,4vw,3.5rem)]">
        <button className="cursor-pointer" onClick={() => setIsMenuOpen(true)}>
          <TextAlignJustify />
        </button>
      </div>
    </>
  );
};

export default Sidebar;
