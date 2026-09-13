import Image from "next/image";
import React from "react";
import FadeIn from "./FadeIn";
import { useLanguage } from "@/i18n/LanguageContext";
import TsImage from "@/assets/skills/typescript.svg";
import ReactImage from "@/assets/skills/react.svg";
import ReactNativeImage from "@/assets/skills/reactnative.svg";
import NextImage from "@/assets/skills/next.svg";
import NodeImage from "@/assets/skills/node.svg";
import ExpressImage from "@/assets/skills/express.svg";
import PostgreImage from "@/assets/skills/postgresql.svg";
import PrismaImage from "@/assets/skills/prisma.svg";
import TailwindImage from "@/assets/skills/tailwindcss.svg";
import PythonImage from "@/assets/skills/python.svg";
import LangChainImage from "@/assets/skills/langchain.svg";
import LangGraphImage from "@/assets/skills/langgraph.svg";
import OpenAIImage from "@/assets/skills/openai.svg";
import ClaudeImage from "@/assets/skills/claude.svg";
import RAGImage from "@/assets/skills/rag.svg";
import PromptImage from "@/assets/skills/prompt.svg";
import N8nImage from "@/assets/skills/n8n.svg";
import RabbitMQImage from "@/assets/skills/rabbitmq.svg";
import DockerImage from "@/assets/skills/docker.svg";
import MongoImage from "@/assets/skills/mongodb.svg";
import AwsImage from "@/assets/skills/aws.svg";
import WeaviateImage from "@/assets/skills/weaviate.svg";

interface SkillItem {
  image: string;
  label: string;
}

interface SkillCategory {
  titleKey: "frontend" | "backend" | "ai" | "platform";
  skills: SkillItem[];
}

const Skills = () => {
  const { t } = useLanguage();

  const categories: SkillCategory[] = [
    {
      titleKey: "ai",
      skills: [
        { image: LangChainImage, label: "LangChain" },
        { image: LangGraphImage, label: "LangGraph" },
        { image: RAGImage, label: "RAG" },
        { image: OpenAIImage, label: "OpenAI API" },
        { image: ClaudeImage, label: "Claude API" },
        { image: PromptImage, label: "Prompt Eng." },
        { image: WeaviateImage, label: "Weaviate" },
      ],
    },
    {
      titleKey: "backend",
      skills: [
        { image: PythonImage, label: "Python" },
        { image: PythonImage, label: "FastAPI" },
        { image: NodeImage, label: "Node.js" },
        { image: ExpressImage, label: "Express" },
      ],
    },
    {
      titleKey: "frontend",
      skills: [
        { image: TsImage, label: "TypeScript" },
        { image: ReactImage, label: "React" },
        { image: NextImage, label: "Next.js" },
        { image: ReactNativeImage, label: "React Native" },
        { image: TailwindImage, label: "Tailwind" },
      ],
    },
    {
      titleKey: "platform",
      skills: [
        { image: PostgreImage, label: "PostgreSQL" },
        { image: PrismaImage, label: "Prisma" },
        { image: DockerImage, label: "Docker" },
        { image: RabbitMQImage, label: "RabbitMQ" },
        { image: N8nImage, label: "n8n" },
        { image: MongoImage, label: "MongoDB" },
        { image: AwsImage, label: "AWS" },
      ],
    },
  ];

  return (
    <section id="skills" className="w-full py-24 md:py-28 scroll-mt-20">
      <div className="max-w-screen-lg mx-auto px-4">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {t.skills.title}
            <span className="block w-14 h-0.5 bg-accent mt-4 rounded-full" />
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
