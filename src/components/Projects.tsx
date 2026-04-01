import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import Image, { StaticImageData } from "next/image";
import React from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import FinanceImage from "@/assets/projects/finance-controller.png";
import FintechImage from "@/assets/projects/fintech.png";
import CoffeeShopImage from "@/assets/projects/coffee-shops.png";
import DogsImage from "@/assets/projects/dogs.png";

interface ProjectData {
  id: number;
  key: "finance" | "fintech" | "coffee" | "dogs";
  techs: string[];
  repo: string;
  site: string;
  image: StaticImageData;
}

const Projects = () => {
  const { t } = useLanguage();

  const projects: ProjectData[] = [
    {
      id: 1,
      key: "finance",
      techs: ["React", "Context API", "Styled Components"],
      repo: "https://github.com/DavidGBbr/Sistema-de-gestao-financeira",
      site: "https://finance-controller.vercel.app/",
      image: FinanceImage,
    },
    {
      id: 2,
      key: "fintech",
      techs: ["React", "TypeScript", "Recharts", "Vite"],
      repo: "https://github.com/DavidGBbr/fintech/tree/main",
      site: "https://fintech-lime.vercel.app/",
      image: FintechImage,
    },
    {
      id: 3,
      key: "coffee",
      techs: ["Next.js", "TypeScript", "Tailwind"],
      repo: "https://github.com/DavidGBbr/coffee-shops-tia-rosa",
      site: "https://coffee-shops-khaki.vercel.app/",
      image: CoffeeShopImage,
    },
    {
      id: 4,
      key: "dogs",
      techs: ["React", "Redux", "Styled Components"],
      repo: "https://github.com/DavidGBbr/Dogs",
      site: "https://dogs-navy.vercel.app/",
      image: DogsImage,
    },
  ];

  return (
    <section id="projetos" className="w-full py-24">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl font-bold">
            {t.projects.title}
            <span className="block w-12 h-1 bg-amber-500 mt-3 rounded-full" />
          </h2>
        </FadeIn>

        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {projects.map(({ id, key, techs, repo, site, image }, index) => (
            <FadeIn key={id} delay={0.1 * (index + 1)}>
              <div className="group h-full rounded-xl border border-neutral-800 bg-neutral-900/50 overflow-hidden hover:border-neutral-700 transition-all duration-300">
                <div className="overflow-hidden">
                  <Image
                    src={image}
                    alt={t.projects[key].name}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-xl font-semibold">
                    {t.projects[key].name}
                  </h3>
                  <p className="text-neutral-400 text-sm mt-2 leading-relaxed">
                    {t.projects[key].description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {techs.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-full bg-neutral-800 text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-5 pt-4 border-t border-neutral-800/50">
                    <a
                      href={repo}
                      target="_blank"
                      className="flex items-center gap-2 text-sm text-neutral-400 hover:text-amber-500 transition-colors"
                    >
                      <FaGithub size={16} />
                      {t.projects.code}
                    </a>
                    <a
                      href={site}
                      target="_blank"
                      className="flex items-center gap-2 text-sm text-neutral-400 hover:text-amber-500 transition-colors"
                    >
                      <FiExternalLink size={16} />
                      {t.projects.demo}
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
