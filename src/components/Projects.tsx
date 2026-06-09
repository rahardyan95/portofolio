"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "Enterprise Dashboard",
      description: "A comprehensive admin dashboard for managing enterprise data with real-time analytics.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
      github: "https://github.com",
      demo: "#"
    },
    {
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution featuring secure payments, inventory management, and user authentication.",
      tech: ["React", "Node.js", "PostgreSQL"],
      github: "https://github.com",
      demo: "#"
    },
    {
      title: "Task Management API",
      description: "A robust RESTful API built for high-performance task scheduling and team collaboration.",
      tech: ["Express", "MongoDB", "Docker"],
      github: "https://github.com",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Featured Projects</h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>
          <p className="mt-4 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            A selection of my recent work. These projects demonstrate my ability to solve complex problems and build scalable applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-blue-100/40 dark:hover:shadow-none transition-all group flex flex-col"
            >
              <div className="h-48 bg-blue-50 dark:bg-slate-800 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-400 to-transparent"></div>
                 <span className="text-blue-300 dark:text-slate-600 font-medium text-lg">Project Preview</span>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 group-hover:text-blue-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-3 py-1 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-300 text-xs font-medium rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors">
                    <FaGithub size={16} className="mr-1.5" /> Code
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 transition-colors ml-auto">
                    Live Demo <ExternalLink size={16} className="ml-1.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
