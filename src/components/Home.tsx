import React from "react";
import Image from "next/image";
import ProfileImage from "@/assets/profileImage.png";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { AiOutlineDownload } from "react-icons/ai";
import FadeIn from "./FadeIn";

const Home = () => {
  return (
    <section id="home" className="min-h-screen w-full flex items-center">
      <div className="max-w-screen-lg mx-auto px-4 pt-20 pb-10 flex flex-col-reverse md:flex-row items-center justify-between gap-12 w-full">
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
          <FadeIn>
            <p className="text-amber-500 text-sm font-medium tracking-wider uppercase mb-3">
              Desenvolvedor Full Stack
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              David Brigido
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-neutral-400 mt-4 max-w-lg text-lg leading-relaxed">
              Transformo ideias em aplicações web completas e performáticas. Do
              banco de dados à interface, com foco em qualidade e boas práticas.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-6 text-sm text-neutral-500">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full" />+
                {new Date().getFullYear() - 2021} anos de experiência
              </span>
              <span className="hidden sm:inline text-neutral-700">|</span>
              <span>React, Next.js, Node.js, TypeScript</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-8">
              <a
                href="https://drive.google.com/file/d/1YEmk_OD7OGDfagDsCBcv3f8b-PV2x3J0/view?usp=drive_link"
                target="_blank"
                className="flex items-center gap-2 px-6 py-3 bg-amber-500 text-black font-medium rounded-lg hover:bg-amber-400 transition-colors duration-200"
              >
                <AiOutlineDownload size={18} />
                Currículo
              </a>
              <a
                href="#contato"
                className="flex items-center gap-2 px-6 py-3 border border-neutral-700 text-neutral-300 rounded-lg hover:border-neutral-500 hover:text-white transition-all duration-200"
              >
                Entre em contato
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.5}>
            <div className="flex gap-4 mt-8">
              <a
                href="https://www.linkedin.com/in/david-brigido/"
                target="_blank"
                aria-label="LinkedIn"
                className="text-neutral-500 hover:text-amber-500 transition-colors duration-200"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://github.com/DavidGBbr"
                target="_blank"
                aria-label="GitHub"
                className="text-neutral-500 hover:text-amber-500 transition-colors duration-200"
              >
                <FaGithub size={20} />
              </a>
            </div>
          </FadeIn>
        </div>

        <FadeIn direction="right" delay={0.2} className="flex-shrink-0">
          <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-2 border-neutral-800">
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
