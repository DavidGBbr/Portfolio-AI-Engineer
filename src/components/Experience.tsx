import React from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import { HiOutlineBriefcase, HiOutlineAcademicCap } from "react-icons/hi2";

const Experience = () => {
  const { t } = useLanguage();

  const jobs = [t.experience.job1, t.experience.job2, t.experience.job3];

  return (
    <section id="experiencia" className="w-full py-24 md:py-28 scroll-mt-20">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {t.experience.title}
            <span className="block w-14 h-0.5 bg-accent mt-4 rounded-full" />
          </h2>
        </FadeIn>

        <div className="mt-12 space-y-8">
          {jobs.map((job, i) => (
            <FadeIn key={job.company} delay={0.1 * (i + 1)}>
              <div className="relative pl-8 border-l-2 border-neutral-800">
                <div className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center">
                  <HiOutlineBriefcase className="w-3 h-3 text-accent" />
                </div>

                <div className="p-6 rounded-xl border border-neutral-800 bg-neutral-900/50">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {job.role}
                      </h3>
                      <p className="text-accent text-sm font-medium mt-1">
                        {job.company}{" "}
                        <span className="text-neutral-500 font-normal">
                          · {job.location}
                        </span>
                      </p>
                    </div>
                    <span className="text-xs text-neutral-500 bg-neutral-800 px-3 py-1 rounded-full w-fit">
                      {job.period}
                    </span>
                  </div>

                  <ul className="space-y-2.5 mt-4">
                    {job.bullets.map((bullet: string, j: number) => (
                      <li
                        key={j}
                        className="flex gap-2 text-sm text-neutral-400 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 bg-accent/60 rounded-full mt-1.5 flex-shrink-0" />
                        {bullet}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-neutral-800/50">
                    {job.stack.split(", ").map((tech: string) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-full bg-neutral-800 text-neutral-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}

          <FadeIn delay={0.4}>
            <div className="relative pl-8 border-l-2 border-neutral-800">
              <div className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center">
                <HiOutlineAcademicCap className="w-3 h-3 text-accent" />
              </div>

              <div className="p-6 rounded-xl border border-neutral-800 bg-neutral-900/50">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                      {t.experience.education}
                    </p>
                    <h3 className="text-lg font-semibold text-white">
                      {t.experience.degree}
                    </h3>
                    <p className="text-accent text-sm font-medium mt-1">
                      {t.experience.school}
                    </p>
                  </div>
                  <span className="text-xs text-neutral-500 bg-neutral-800 px-3 py-1 rounded-full w-fit">
                    {t.experience.schoolPeriod}
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default Experience;
