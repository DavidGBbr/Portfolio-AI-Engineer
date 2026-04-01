import React from "react";
import FadeIn from "./FadeIn";

const About = () => {
  const highlights = [
    {
      label: "Experiência",
      value: `+${new Date().getFullYear() - 2021} anos`,
    },
    { label: "Foco", value: "Full Stack" },
    { label: "Stack principal", value: "React & Node" },
  ];

  return (
    <section id="sobre" className="w-full py-24">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl font-bold">
            Sobre mim
            <span className="block w-12 h-1 bg-amber-500 mt-3 rounded-full" />
          </h2>
        </FadeIn>

        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {highlights.map((item, i) => (
            <FadeIn key={item.label} delay={0.1 * (i + 1)}>
              <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900/50">
                <p className="text-xs text-neutral-500 uppercase tracking-wider">
                  {item.label}
                </p>
                <p className="text-lg font-semibold mt-1 text-amber-500">
                  {item.value}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <p className="text-neutral-400 text-lg leading-relaxed mt-10 max-w-3xl">
            Desenvolvedor Full Stack com experiência na construção de aplicações
            web escaláveis e de alto desempenho. Trabalho com React, Next.js,
            Node.js e TypeScript no dia a dia, sempre priorizando código limpo,
            boas práticas e entregas com qualidade.
          </p>
        </FadeIn>

        <FadeIn delay={0.4}>
          <p className="text-neutral-400 text-lg leading-relaxed mt-4 max-w-3xl">
            Tenho facilidade de adaptação, gosto de resolver problemas complexos
            e estou sempre buscando evoluir. Aberto a novos desafios e pronto
            para contribuir em equipe.
          </p>
        </FadeIn>
      </div>
    </section>
  );
};

export default About;
