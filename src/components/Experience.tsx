import React from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import { HiOutlineBriefcase, HiOutlineAcademicCap } from "react-icons/hi2";

const Experience = () => {
  const { t } = useLanguage();

  const jobs = [t.experience.job1, t.experience.job2];

  return (
    <section id="experiencia" className="w-full py-24">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl font-bold">
            {t.experience.title}
            <span className="block w-12 h-1 bg-amber-500 mt-3 rounded-full" />
          </h2>
        </FadeIn>

        <div className="mt-12 space-y-8">
          {jobs.map((job, i) => (
            <FadeIn key={job.company} delay={0.1 * (i + 1)}>
              <div className="relative pl-8 border-l-2 border-neutral-800">
                <div className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center">
                  <HiOutlineBriefcase className="w-3 h-3 text-amber-500" />
                </div>

                <div className="p-6 rounded-xl border border-neutral-800 bg-neutral-900/50">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {job.role}
                      </h3>
                      <p className="text-amber-500 text-sm font-medium">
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

                  <ul className="space-y-2 mt-4">
                    {job.bullets.map((bullet: string, j: number) => (
                      <li
                        key={j}
                        className="flex gap-2 text-sm text-neutral-400 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 bg-amber-500/60 rounded-full mt-1.5 flex-shrink-0" />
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

          <FadeIn delay={0.3}>
            <div className="relative pl-8 border-l-2 border-neutral-800">
              <div className="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center">
                <HiOutlineAcademicCap className="w-3 h-3 text-amber-500" />
              </div>

              <div className="p-6 rounded-xl border border-neutral-800 bg-neutral-900/50">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <div>
                    <p className="text-xs text-neutral-500 uppercase tracking-wider mb-1">
                      {t.experience.education}
                    </p>
                    <h3 className="text-lg font-semibold text-white">
                      {t.experience.degree}
                    </h3>
                    <p className="text-amber-500 text-sm font-medium">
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
