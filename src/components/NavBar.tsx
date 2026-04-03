import Link from "next/link";
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useLanguage } from "@/i18n/LanguageContext";

const NavBar = () => {
  const [menu, setMenu] = useState(false);
  const { locale, t, toggleLocale } = useLanguage();

  const links = [
    { id: 1, section: "home", label: t.nav.home },
    { id: 2, section: "sobre", label: t.nav.about },
    { id: 3, section: "ia", label: t.nav.ai },
    { id: 4, section: "experiencia", label: t.nav.experience },
    { id: 5, section: "skills", label: t.nav.skills },
    { id: 6, section: "projetos", label: t.nav.projects },
    { id: 7, section: "contato", label: t.nav.contact },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-neutral-800/50">
      <div className="max-w-screen-lg mx-auto flex justify-between items-center h-16 px-4">
        <Link href="#" className="text-lg font-semibold text-amber-500">
          David Brigido
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8">
            {links.map(({ id, section, label }) => (
              <li key={id}>
                <Link
                  href={section === "home" ? "#" : `#${section}`}
                  className="text-sm text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <button
            onClick={toggleLocale}
            className="text-xs font-medium px-3 py-1.5 rounded-md border border-neutral-700 text-neutral-400 hover:text-white hover:border-neutral-500 transition-colors duration-200"
          >
            {locale === "pt" ? "EN" : "PT"}
          </button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggleLocale}
            className="text-xs font-medium px-3 py-1.5 rounded-md border border-neutral-700 text-neutral-400 hover:text-white transition-colors"
          >
            {locale === "pt" ? "EN" : "PT"}
          </button>
          <button
            onClick={() => setMenu(!menu)}
            className="z-50 text-neutral-400"
            aria-label="Toggle menu"
          >
            {menu ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {menu && (
          <div className="fixed inset-0 bg-[#0a0a0a]/95 backdrop-blur-md flex flex-col items-center justify-center md:hidden">
            {links.map(({ id, section, label }) => (
              <Link
                key={id}
                href={section === "home" ? "#" : `#${section}`}
                onClick={() => setMenu(false)}
                className="py-4 text-2xl text-neutral-300 hover:text-amber-500 transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
