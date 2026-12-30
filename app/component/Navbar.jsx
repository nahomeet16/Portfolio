"use client";

import { useState } from "react";
import Image from "next/image";
import sun from "../../asset/sun.png";
import menu from "../../asset/menu.png";
import cross from "../../asset/cross.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav
      id="top"
      className="fixed z-50 w-full px-4 py-3 lg:px-8 xl:px-[8%]
      flex items-center justify-between bg-black font-ovo text-white"
    >
      <a href="#top" className="text-sm text-[rgb(224,74,37)] sm:text-base">
        Nahom Firdaweke
      </a>

      <ul className="hidden md:flex items-center gap-6 lg:gap-8 rounded-full px-12 py-3 bg-black text-white shadow-sm [&_a]:transition-colors [&_a:hover]:text-[rgb(224,74,37)]">
        <li>
          <a href="#top">Home</a>
        </li>
        <li>
          <a href="#about">About me</a>
        </li>
        <li>
          <a href="#skill">Skill</a>
        </li>
        <li>
          <a href="#work">My Work</a>
        </li>
        <li>
          <a href="#contact">Contact me</a>
        </li>
      </ul>

      <div className="flex items-center gap-2 sm:gap-4">
        <button type="button">
          <Image src={sun} alt="Sun" className="h-6 w-10 sm:h-7 sm:w-12" />
        </button>
        <a
          href="#footer"
          className="hidden lg:flex items-center 
           px-10 py-2.5 border border-gray-500 rounded-full ml-4 transition-colors hover:text-[rgb(224,74,37)]"
        >
          Contact
        </a>

        <button
          type="button"
          className="block md:hidden ml-1 sm:ml-3"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
        >
          <Image src={menu} alt="" width={24} height={24} className="h-6 w-6" />
        </button>
      </div>

      <ul
        id="mobile-navigation"
        className={`fixed right-0 top-0 z-50 flex h-dvh w-64 flex-col gap-4 bg-black px-10 py-20 text-white transition-transform duration-500 md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        } [&_a]:transition-colors [&_a:hover]:text-[rgb(224,74,37)]`}
        aria-hidden={!isMenuOpen}
        inert={!isMenuOpen}
      >
        <li className="absolute right-6 top-6">
          <button
            type="button"
            className="h-5 w-5"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          >
            <Image
              src={cross}
              alt=""
              width={20}
              height={20}
              className="h-full w-full object-contain"
            />
          </button>
        </li>
        <li>
          <a onClick={closeMenu} href="#top">
            Home
          </a>
        </li>
        <li>
          <a onClick={closeMenu} href="#about">
            About me
          </a>
        </li>
        <li>
          <a onClick={closeMenu} href="#skill">
            Skill
          </a>
        </li>
        <li>
          <a onClick={closeMenu} href="#work">
            My Work
          </a>
        </li>
        <li>
          <a onClick={closeMenu} href="#contact">
            Contact me
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
