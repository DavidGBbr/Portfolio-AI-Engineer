import { NavLinkType } from "@/types/NavLink";
import Link from "next/link";
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

const NavBar = () => {
  const [menu, setMenu] = useState(false);

  const links: NavLinkType[] = [
    { id: 1, section: "home" },
    { id: 2, section: "sobre" },
    { id: 3, section: "skills" },
    { id: 4, section: "projetos" },
    { id: 5, section: "contato" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-neutral-800/50">
      <div className="max-w-screen-lg mx-auto flex justify-between items-center h-16 px-4">
        <Link href="#" className="text-lg font-semibold text-amber-500">
          David Brigido
        </Link>

        <ul className="hidden md:flex gap-8">
          {links.map(({ id, section }) => (
            <li key={id}>
              <Link
                href={section === "home" ? "#" : `#${section}`}
                className="text-sm text-neutral-400 hover:text-white transition-colors duration-200 capitalize"
              >
                {section}
              </Link>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setMenu(!menu)}
          className="z-50 text-neutral-400 md:hidden"
          aria-label="Toggle menu"
        >
          {menu ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        {menu && (
          <div className="fixed inset-0 bg-[#0a0a0a]/95 backdrop-blur-md flex flex-col items-center justify-center md:hidden">
            {links.map(({ id, section }) => (
              <Link
                key={id}
                href={section === "home" ? "#" : `#${section}`}
                onClick={() => setMenu(false)}
                className="py-4 text-2xl text-neutral-300 hover:text-amber-500 transition-colors capitalize"
              >
                {section}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
