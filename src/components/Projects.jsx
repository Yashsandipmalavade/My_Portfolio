import { useState } from "react";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Personal portfolio built with React & Tailwind.",
      tech: "React, Tailwind CSS",
      image: "/projects/portfolio.png",
      live: "https://yourdomain.com",
      github: "https://github.com/...",
    },
    {
      title: "E-Commerce App",
      description: "Full MERN stack shopping app.",
      tech: "MongoDB, Express, React, Node",
      image: "/projects/ecommerce.png",
      github: "https://github.com/yourrepo",
      live: "https://ecommerce.vercel.app",
    },
    {
      title: "E-Commerce App",
      description: "Full MERN stack shopping app.",
      tech: "MongoDB, Express, React, Node",
      image: "/projects/ecommerce.png",
      github: "https://github.com/yourrepo",
      live: "https://ecommerce.vercel.app",
    },
    {
      title: "E-Commerce App",
      description: "Full MERN stack shopping app.",
      tech: "MongoDB, Express, React, Node",
      image: "/projects/ecommerce.png",
      github: "https://github.com/yourrepo",
      live: "https://ecommerce.vercel.app",
    },
  ];

  const [index, setIndex] = useState(0);
  const next = () => {
    if (index < projects.length - 1) {
      setIndex(index + 1);
    }
  };
  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  return (
    <section id="projects" className="py-20 overflow-hidden">
      <h2 className="text-4xl font-bold text-center mb-10">Projects</h2>
      <div className="relative max-w-3xl mx-auto">
        <button
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 
                     bg-white text-black p-3 rounded-full shadow"
        >
          ◀
        </button>
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {projects.map((project, i) => (
              <div
                key={i}
                className="min-w-full flex justify-center"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 
                     bg-white text-black p-3 rounded-full shadow"
        >
          ▶
        </button>
      </div>
    </section>
  );
}
