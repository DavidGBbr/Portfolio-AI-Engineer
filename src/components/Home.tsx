import React from "react";
import Image from "next/image";
import ProfileImage from "@/assets/profileImage.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { HiOutlineCodeBracket } from "react-icons/hi2";
import FadeIn from "./FadeIn";
import { useLanguage } from "@/i18n/LanguageContext";

const Home = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className="min-h-screen w-full flex items-center scroll-mt-20">
      <div className="max-w-screen-lg mx-auto px-4 pt-24 pb-16 flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-16 w-full">
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
          <FadeIn>
            <p className="text-accent text-sm font-medium tracking-wider uppercase mb-3">
              {t.hero.role}
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              David Brigido
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-neutral-400 mt-5 max-w-xl text-lg leading-relaxed">
              {t.hero.description}
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-6 text-sm text-neutral-500">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-accent rounded-full" />+
                {new Date().getFullYear() - 2021} {t.hero.yearsExp}
              </span>
              <span className="hidden sm:inline text-neutral-700">|</span>
              <span>{t.hero.stack}</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-8">
              <a
                href="#projetos"
                className="flex items-center gap-2 px-6 py-3 bg-accent text-neutral-950 font-medium rounded-lg hover:bg-accent-hover transition-colors duration-200"
              >
                <HiOutlineCodeBracket size={18} />
                {t.hero.portfolio}
              </a>
              <a
                href="#contato"
                className="flex items-center gap-2 px-6 py-3 border border-neutral-700 text-neutral-300 rounded-lg hover:border-neutral-500 hover:text-white transition-all duration-200"
              >
                {t.hero.contact}
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.5}>
            <div className="flex gap-4 mt-8">
              <a
                href="https://www.linkedin.com/in/david-brigido/"
                target="_blank"
                aria-label="LinkedIn"
                className="text-neutral-500 hover:text-accent transition-colors duration-200"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://github.com/DavidGBbr"
                target="_blank"
                aria-label="GitHub"
                className="text-neutral-500 hover:text-accent transition-colors duration-200"
              >
                <FaGithub size={20} />
              </a>
            </div>
          </FadeIn>
        </div>

        <FadeIn direction="right" delay={0.2} className="flex-shrink-0">
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-neutral-800 ring-2 ring-accent/25 ring-offset-2 ring-offset-[#0a0a0a]">
            <Image
              src={ProfileImage}
              alt="David Brigido"
              placeholder="blur"
              unoptimized
              className="w-full h-full object-cover"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Home;
