import React from "react";
import { motion } from "framer-motion";//need framer motion to fill bars from 0 to its actual values

const SkillBar = ({ name, level, color, delay }) => (
  <motion.div
    className="mb-4"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
  >
    <div className="flex justify-between mb-1">
      <span className="font-semibold text-fuchsia-700 dark:text-fuchsia-300">
        {name}
      </span>
      <span className="text-sm text-gray-700 dark:text-gray-300">{level}%</span>
    </div>

    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
      <motion.div
        className="h-3 rounded-full"
        style={{
          background: color || "linear-gradient(to right, cyan, aqua)",
        }}
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{ duration: 2.0, delay }}
        viewport={{ once: true }}
      ></motion.div>
    </div>
  </motion.div>
);

export default function Skills() {
  const frontendSkills = [
    { name: "HTML", level: 90 },
    { name: "CSS", level: 85 },
    { name: "JavaScript", level: 85 },
    { name: "React.js", level: 80 },
    { name: "Tailwind CSS", level: 60 },
  ];

  const backendSkills = [
    { name: "Node.js", level: 80 },
    { name: "Express.js", level: 75 },
    { name: "MongoDB", level: 75 },
    { name: "RESTful APIs", level: 80 },
    { name: "JWT / Auth", level: 65 },
    { name: "Postman", level: 70 },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 scroll-mt-10 dark:bg-gray-900">
      <motion.h2
        className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0 }}
        viewport={{ once: false }}
      >
        Skills I Have Mastered
      </motion.h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6">
        {/* Backend Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.0 }}
          viewport={{ once: false }}
        >
          <h3 className="text-2xl font-bold text-center mb-6 text-cyan-600 dark:text-cyan-400">
            Backend
          </h3>
          {backendSkills.map((skill, i) => (
            <SkillBar key={skill.name} {...skill} delay={i * 0.1} />
          ))}
        </motion.div>

        {/* Frontend Section */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.0 }}
          viewport={{ once: false }}
        >
          <h3 className="text-2xl font-bold text-center mb-6 text-cyan-600 dark:text-cyan-400">
            Frontend
          </h3>
          {frontendSkills.map((skill, i) => (
            <SkillBar key={skill.name} {...skill} delay={i * 0.1} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
