import { FiExternalLink } from "react-icons/fi";
import Image, { StaticImageData } from "next/image";
import React from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import FintechImage from "@/assets/projects/fintech.png";
import DogsImage from "@/assets/projects/dogs.png";
import TodoaiImage from "@/assets/projects/todoai.png";

interface ProjectData {
  id: number;
  key: "fintech" | "dogs" | "todoai";
  techs: string[];
  site: string;
  image: StaticImageData;
}

const Projects = () => {
  const { t } = useLanguage();

  const projects: ProjectData[] = [
    {
      id: 1,
      key: "todoai",
      techs: ["Next.js", "NestJS", "LangChain", "LangGraph", "Prisma"],
      site: "https://todoia.davidbrigido.com.br/",
      image: TodoaiImage,
    },
    {
      id: 2,
      key: "fintech",
      techs: ["React", "TypeScript", "Recharts", "Vite"],
      site: "https://fintech-lime.vercel.app/",
      image: FintechImage,
    },
    {
      id: 3,
      key: "dogs",
      techs: ["React", "Redux", "Styled Components", "REST API"],
      site: "https://dogs-navy.vercel.app/",
      image: DogsImage,
    },
  ];

  return (
    <section id="projetos" className="w-full py-24 md:py-28 scroll-mt-20">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {t.projects.title}
            <span className="block w-14 h-0.5 bg-accent mt-4 rounded-full" />
          </h2>
        </FadeIn>

        <div className="grid sm:grid-cols-2 gap-6 mt-12">
          {projects.map(({ id, key, techs, site, image }, index) => (
            <FadeIn key={id} delay={0.1 * (index + 1)}>
              <div className="group h-full rounded-xl border border-neutral-800 bg-neutral-900/50 overflow-hidden hover:border-neutral-700 transition-all duration-300 flex flex-col">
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
                  <div className="flex gap-4 mt-auto pt-4 border-t border-neutral-800/50">
                    <a
                      href={site}
                      target="_blank"
                      className="flex items-center gap-2 text-sm text-neutral-400 hover:text-accent transition-colors"
                    >
                      <FiExternalLink size={16} />
                      {t.projects.visit}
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
