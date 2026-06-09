"use client";

import { motion } from "framer-motion";
import { Code2, Database, Layout, Server } from "lucide-react";

export default function About() {
  const skills = [
    { name: "Frontend Development", icon: <Layout className="text-blue-500" />, desc: "React, Next.js, Tailwind CSS" },
    { name: "Backend Development", icon: <Server className="text-blue-500" />, desc: "Node.js, Express, APIs" },
    { name: "Database Management", icon: <Database className="text-blue-500" />, desc: "PostgreSQL, MongoDB, MySQL" },
    { name: "Software Architecture", icon: <Code2 className="text-blue-500" />, desc: "Clean Code, System Design" },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-slate-800 dark:text-slate-100">About & Skills</h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto mt-4 rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold text-slate-800 dark:text-slate-100 mb-4">
              Passionate about creating elegant solutions
            </h3>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              With a strong foundation in modern web technologies, I build scalable and maintainable applications. My focus is on writing clean, efficient code and creating intuitive user experiences.
            </p>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              I am constantly learning new tools and frameworks to stay at the forefront of the IT industry, ensuring that the solutions I provide are modern, secure, and robust.
            </p>
          </motion.div>

          <div id="skills" className="grid sm:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:shadow-lg hover:shadow-blue-100/50 dark:hover:shadow-none transition-all"
              >
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-xl flex items-center justify-center mb-4">
                  {skill.icon}
                </div>
                <h4 className="text-lg font-semibold text-slate-800 dark:text-slate-100 mb-2">{skill.name}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
