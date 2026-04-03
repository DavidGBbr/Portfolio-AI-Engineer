import Image from "next/image";
import React from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import HtmlImage from "@/assets/skills/html.svg";
import CssImage from "@/assets/skills/css.svg";
import JsImage from "@/assets/skills/javascript.svg";
import TsImage from "@/assets/skills/typescript.svg";
import JavaImage from "@/assets/skills/java.svg";
import ReactImage from "@/assets/skills/react.svg";
import ReactNativeImage from "@/assets/skills/reactnative.svg";
import NextImage from "@/assets/skills/next.svg";
import NodeImage from "@/assets/skills/node.svg";
import ExpressImage from "@/assets/skills/express.svg";
import MysqlImage from "@/assets/skills/mysql.svg";
import PostgreImage from "@/assets/skills/postgresql.svg";
import FirebaseImage from "@/assets/skills/firebase.svg";
import MongoImage from "@/assets/skills/mongodb.svg";
import SequelizeImage from "@/assets/skills/sequelize.svg";
import PrismaImage from "@/assets/skills/prisma.svg";
import TailwindImage from "@/assets/skills/tailwindcss.svg";
import StyledImage from "@/assets/skills/styledcomponents.svg";
import ReduxImage from "@/assets/skills/redux.svg";
import JestImage from "@/assets/skills/jest.svg";
import PythonImage from "@/assets/skills/python.svg";
import LangChainImage from "@/assets/skills/langchain.svg";
import OpenAIImage from "@/assets/skills/openai.svg";
import ClaudeImage from "@/assets/skills/claude.svg";
import RAGImage from "@/assets/skills/rag.svg";
import PromptImage from "@/assets/skills/prompt.svg";
import N8nImage from "@/assets/skills/n8n.svg";
import BullMQImage from "@/assets/skills/bullmq.svg";
import RabbitMQImage from "@/assets/skills/rabbitmq.svg";
import DockerImage from "@/assets/skills/docker.svg";
import VPSImage from "@/assets/skills/vps.svg";

interface SkillItem {
  image: string;
  label: string;
}

interface SkillCategory {
  titleKey: "frontend" | "backend" | "ai" | "infra" | "database" | "testing";
  skills: SkillItem[];
}

const Skills = () => {
  const { t } = useLanguage();

  const categories: SkillCategory[] = [
    {
      titleKey: "frontend",
      skills: [
        { image: HtmlImage, label: "HTML" },
        { image: CssImage, label: "CSS" },
        { image: JsImage, label: "JavaScript" },
        { image: TsImage, label: "TypeScript" },
        { image: ReactImage, label: "React" },
        { image: ReactNativeImage, label: "React Native" },
        { image: NextImage, label: "Next.js" },
        { image: TailwindImage, label: "Tailwind" },
        { image: StyledImage, label: "Styled Comp." },
        { image: ReduxImage, label: "Redux" },
      ],
    },
    {
      titleKey: "backend",
      skills: [
        { image: NodeImage, label: "Node.js" },
        { image: ExpressImage, label: "Express" },
        { image: JavaImage, label: "Java" },
        { image: PythonImage, label: "Python" },
      ],
    },
    {
      titleKey: "ai",
      skills: [
        { image: LangChainImage, label: "LangChain" },
        { image: OpenAIImage, label: "OpenAI API" },
        { image: ClaudeImage, label: "Claude API" },
        { image: RAGImage, label: "RAG" },
        { image: PromptImage, label: "Prompt Eng." },
        { image: N8nImage, label: "n8n" },
        { image: PythonImage, label: "Python (AI)" },
      ],
    },
    {
      titleKey: "infra",
      skills: [
        { image: DockerImage, label: "Docker" },
        { image: VPSImage, label: "VPS / Deploy" },
        { image: BullMQImage, label: "BullMQ" },
        { image: RabbitMQImage, label: "RabbitMQ" },
      ],
    },
    {
      titleKey: "database",
      skills: [
        { image: MysqlImage, label: "MySQL" },
        { image: PostgreImage, label: "PostgreSQL" },
        { image: MongoImage, label: "MongoDB" },
        { image: FirebaseImage, label: "Firebase" },
        { image: SequelizeImage, label: "Sequelize" },
        { image: PrismaImage, label: "Prisma" },
      ],
    },
    {
      titleKey: "testing",
      skills: [{ image: JestImage, label: "Jest" }],
    },
  ];

  return (
    <section id="skills" className="w-full py-24">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl font-bold">
            {t.skills.title}
            <span className="block w-12 h-1 bg-amber-500 mt-3 rounded-full" />
          </h2>
        </FadeIn>

        <div className="mt-12 space-y-10">
          {categories.map((category, catIndex) => (
            <FadeIn key={category.titleKey} delay={0.1 * (catIndex + 1)}>
              <div>
                <h3 className="text-sm text-neutral-500 uppercase tracking-wider mb-4">
                  {t.skills[category.titleKey]}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {category.skills.map(({ image, label }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 p-3 rounded-lg border border-neutral-800 bg-neutral-900/50 hover:border-neutral-700 transition-colors duration-200"
                    >
                      <Image src={image} alt={label} className="w-8 h-8" />
                      <span className="text-sm text-neutral-300">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
