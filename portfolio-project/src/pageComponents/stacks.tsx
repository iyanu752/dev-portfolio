import type { ReactNode } from "react";
import {
  SiAngular,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiGit,
  SiGrafana,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedis,
  SiSharp,
  SiTypescript,
} from "react-icons/si";
import { ArrowUpRight, CircleDot, CloudCog } from "lucide-react";
import { useState } from "react";

type Stack = {
  id: number;
  title: string;
  link: string;
  category: string;
  icon: ReactNode;
  color: string;
};

export default function Stacks() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const stacks: Stack[] = [
    { id: 1, title: "React", link: "https://react.dev/", category: "FRONTEND", icon: <SiReact className="h-10 w-10" />, color: "#61DAFB" },
    { id: 2, title: "Next.js", link: "https://nextjs.org/", category: "FRONTEND", icon: <SiNextdotjs className="h-10 w-10" />, color: "#f4f1e9" },
    { id: 3, title: "Angular", link: "https://angular.dev/", category: "FRONTEND", icon: <SiAngular className="h-10 w-10" />, color: "#DD0031" },
    { id: 4, title: "TypeScript", link: "https://www.typescriptlang.org/", category: "LANGUAGE", icon: <SiTypescript className="h-10 w-10" />, color: "#3178C6" },
    { id: 5, title: "JavaScript", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", category: "LANGUAGE", icon: <SiJavascript className="h-10 w-10" />, color: "#F7DF1E" },
    { id: 6, title: "C#", link: "https://learn.microsoft.com/en-us/dotnet/csharp/", category: "LANGUAGE", icon: <SiSharp className="h-10 w-10" />, color: "#9B4F96" },
    { id: 7, title: "Node.js", link: "https://nodejs.org/en", category: "BACKEND", icon: <SiNodedotjs className="h-10 w-10" />, color: "#339933" },
    { id: 8, title: "Nest.js", link: "https://nestjs.com/", category: "BACKEND", icon: <SiNestjs className="h-10 w-10" />, color: "#E0234E" },
    { id: 9, title: "Express", link: "https://expressjs.com/", category: "BACKEND", icon: <SiExpress className="h-10 w-10" />, color: "#f4f1e9" },
    { id: 10, title: ".NET", link: "https://dotnet.microsoft.com/", category: "BACKEND", icon: <SiDotnet className="h-10 w-10" />, color: "#512BD4" },
    { id: 11, title: "MongoDB", link: "https://www.mongodb.com/", category: "DATABASE", icon: <SiMongodb className="h-10 w-10" />, color: "#47A248" },
    { id: 12, title: "PostgreSQL", link: "https://www.postgresql.org/", category: "DATABASE", icon: <SiPostgresql className="h-10 w-10" />, color: "#4169E1" },
    { id: 13, title: "Redis", link: "https://redis.io/", category: "INFRA", icon: <SiRedis className="h-10 w-10" />, color: "#FF4438" },
    { id: 14, title: "Docker", link: "https://www.docker.com/", category: "INFRA", icon: <SiDocker className="h-10 w-10" />, color: "#2496ED" },
    { id: 15, title: "Azure DevOps", link: "https://azure.microsoft.com/products/devops", category: "TOOLS", icon: <CloudCog className="h-10 w-10" />, color: "#0078D7" },
    { id: 16, title: "Postman", link: "https://www.postman.com/", category: "TOOLS", icon: <SiPostman className="h-10 w-10" />, color: "#FF6C37" },
    { id: 17, title: "Git", link: "https://git-scm.com/", category: "TOOLS", icon: <SiGit className="h-10 w-10" />, color: "#F05032" },
    { id: 18, title: "Grafana", link: "https://grafana.com/", category: "TOOLS", icon: <SiGrafana className="h-10 w-10" />, color: "#F46800" },
  ];

  const categories = ["ALL", ...Array.from(new Set(stacks.map((stack) => stack.category)))];
  const filteredStacks =
    selectedCategory === "ALL"
      ? stacks
      : stacks.filter((stack) => stack.category === selectedCategory);

  return (
    <section className="px-4 pb-10 text-white md:px-6">
      <div className="mx-auto max-w-7xl overflow-hidden border border-white/15 bg-[#111]">
        <div className="flex flex-wrap gap-3 border-b border-white/15 p-5 md:p-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`tech-button ${selectedCategory === category ? "tech-button--solid" : ""}`}
            >
              <CircleDot className="h-4 w-4" />
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredStacks.map((stack, index) => (
            <a
              key={stack.id}
              href={stack.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid min-h-52 content-between border-b border-r border-white/15 p-5 transition duration-200 hover:bg-[#104bff]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-terminal text-xs uppercase tracking-[0.08em] text-[#d6ff00]">
                  {stack.category}
                </span>
                <span className="font-terminal text-xs text-white/55">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="mb-5" style={{ color: stack.color }}>
                    {stack.icon}
                  </div>
                  <h3 className="text-3xl font-black uppercase text-white">{stack.title}</h3>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#d6ff00] text-[#111] transition group-hover:bg-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
