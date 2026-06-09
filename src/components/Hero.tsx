"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-48 md:pb-32 bg-soft-gradient min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="md:w-1/2 space-y-6"
          >
            <div className="inline-block px-4 py-1.5 rounded-full bg-blue-100/50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-sm font-medium tracking-wide border border-blue-200 dark:border-blue-800">
              Welcome to my portfolio
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-800 dark:text-slate-100 leading-tight">
              Hi, I&apos;m <span className="text-blue-500">Rahardyan</span> <br />
              IT Professional
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-lg">
              I specialize in creating clean, efficient, and scalable technology solutions. Let&apos;s build something amazing together.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#projects" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-200 dark:shadow-none transition-all">
                View My Work
                <ArrowRight className="ml-2" size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center px-6 py-3 border border-slate-300 dark:border-slate-700 text-base font-medium rounded-lg text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all">
                <FaLinkedin className="mr-2 text-blue-500" size={18} />
                Connect on LinkedIn
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:w-1/2 flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 dark:from-slate-800 dark:to-slate-900 border-4 border-white dark:border-slate-800 shadow-2xl flex items-center justify-center overflow-hidden">
               {/* Placeholder for Profile Picture or 3D Avatar */}
               <div className="text-blue-300 dark:text-slate-600 text-9xl font-bold opacity-50">R</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
