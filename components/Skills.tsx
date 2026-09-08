"use client";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";

export default function Skills() {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Categorized skills with proficiency levels and icons
  const skillCategories = [
    {
      name: "Frontend",
      icon: "🎨",
      color: "from-blue-500 to-cyan-500",
      skills: [
        { name: "Next.js", level: 100, icon: "⚛️", description: "App Router, SSR, ISR" },
        { name: "React", level: 99, icon: "⚛️", description: "Hooks, Context, Redux" },
        { name: "TypeScript", level: 99, icon: "📘", description: "Types, Generics, Interfaces" },
        { name: "Tailwind CSS", level: 100, icon: "🎨", description: "Responsive, Animations" },
      ]
    },
    {
      name: "Backend",
      icon: "⚙️",
      color: "from-purple-500 to-pink-500",
      skills: [
        { name: "Node.js", level: 100, icon: "🟢", description: "Express, APIs, Microservices" },
        { name: "Spring Boot", level: 99, icon: "🍃", description: "Java, REST, Security" },
        { name: "GraphQL", level: 95, icon: "📊", description: "Apollo, Schema Design" },
      ]
    },
    {
      name: "Database & API",
      icon: "🗄️",
      color: "from-green-500 to-emerald-500",
      skills: [
        { name: "MySQL", level: 100, icon: "🐬", description: "Queries, Optimization" },
        { name: "MongoDB", level: 95, icon: "🍃", description: "Aggregation, Indexing" },
        { name: "REST APIs", level: 100, icon: "🔌", description: "Design, Documentation" },
        { name: "USSD Integration", level: 100, icon: "📱", description: "Payment Systems" },
      ]
    },
    {
      name: "Architecture & Tools",
      icon: "🏗️",
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "System Architecture", level: 98, icon: "🏛️", description: "Scalable Design" },
        { name: "Docker", level: 95, icon: "🐳", description: "Containers, Compose" },
        { name: "AWS", level: 96, icon: "☁️", description: "EC2, S3, Lambda" },
        { name: "CI/CD", level: 100, icon: "🔄", description: "GitHub Actions, Jenkins" },
      ]
    },
    {
      name: "Video Editing and Photohop",
      icon: "",
      color: "from-orange-500 to-red-500",
      skills: [
        { name: "Cupcut", level: 100, icon: "🏛️", description: "Scalable Design" },
        { name: "Filmora", level: 100, icon: "🐳", description: "Scalable Design" },
        { name: "Adobe Premier", level: 96, icon: "☁️", description: "Scalable Design" },
        { name: "Adobe Photoshop", level: 99, icon: "☁️", description: "Photo editing,colour correction,..." },
      ]
    }
  ];

  // Flatten all skills for the grid view
  const allSkills = skillCategories.flatMap(cat => cat.skills);

  // Get skills based on active category
  const displayedSkills = activeCategory === "all" 
    ? allSkills 
    : skillCategories.find(cat => cat.name === activeCategory)?.skills || [];

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      className="relative py-32 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
    >
      {/* Animated background with floating particles */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
            }}
            animate={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              transition: {
                duration: Math.random() * 20 + 20,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          />
        ))}
      </div>

      {/* Geometric shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
        />
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="relative max-w-6xl mx-auto px-4"
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full text-blue-400 text-sm font-mono mb-4"
          >
            ⚡ My Technical Arsenal
          </motion.span>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
              Skills & Expertise
            </span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            A comprehensive overview of my technical toolkit and proficiency levels
          </motion.p>

          {/* Animated underline */}
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "150px" } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-6"
          />
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory("all")}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
              activeCategory === "all"
                ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25"
                : "bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-700"
            }`}
          >
            All Skills
          </motion.button>
          
          {skillCategories.map((category, index) => (
            <motion.button
              key={category.name}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category.name)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                activeCategory === category.name
                  ? `bg-gradient-to-r ${category.color} text-white shadow-lg`
                  : "bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-700"
              }`}
            >
              <span>{category.icon}</span>
              {category.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills grid */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayedSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative"
            >
              {/* Gradient border effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur" />
              
              <div className="relative bg-gray-800/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700 group-hover:border-transparent transition-all duration-300">
                {/* Skill header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{skill.icon}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {skill.name}
                      </h3>
                      <p className="text-sm text-gray-400">{skill.description}</p>
                    </div>
                  </div>
                  
                  {/* Proficiency badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="px-2 py-1 bg-blue-500/20 rounded-lg"
                  >
                    <span className="text-sm font-mono text-blue-400">
                      {skill.level}%
                    </span>
                  </motion.div>
                </div>

                {/* Progress bar */}
                <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                    className={`absolute h-full rounded-full bg-gradient-to-r ${
                      skillCategories.find(cat => 
                        cat.skills.some(s => s.name === skill.name)
                      )?.color || "from-blue-500 to-purple-500"
                    }`}
                  />
                </div>

                {/* Skill tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {skill.name === "Next.js" && (
                    <>
                      <span className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300">SSR</span>
                      <span className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300">App Router</span>
                    </>
                  )}
                  {skill.name === "React" && (
                    <>
                      <span className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300">Hooks</span>
                      <span className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300">Context</span>
                    </>
                  )}
                  {skill.name === "TypeScript" && (
                    <>
                      <span className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300">Types</span>
                      <span className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300">Generics</span>
                    </>
                  )}
                  {/* Add more tags as needed */}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* 3D Skills Cloud Visualization */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20"
        >
          <h3 className="text-2xl font-semibold text-center text-white mb-8">
            Technology Stack Overview
          </h3>
          
          {/* <div className="relative h-64 flex items-center justify-center">
            {allSkills.map((skill, index) => {
              const angle = (index / allSkills.length) * Math.PI * 2;
              const radius = 100;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              
              return (
                <motion.div
                  key={skill.name}
                  className="absolute"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    x: x,
                    y: y,
                  }}
                  transition={{
                    duration: 1,
                    delay: 1 + index * 0.05,
                    type: "spring",
                    stiffness: 50,
                  }}
                  whileHover={{ scale: 1.2 }}
                >
                  <div className="bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700 hover:border-blue-500 transition-colors cursor-default">
                    <span className="text-sm font-medium text-white whitespace-nowrap">
                      {skill.icon} {skill.name}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div> */}
        </motion.div>

        {/* Skill statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div className="text-center p-4 bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-white">20+</div>
            <div className="text-sm text-gray-400">Technologies</div>
          </div>
          <div className="text-center p-4 bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-white">4</div>
            <div className="text-sm text-gray-400">Core Specialties</div>
          </div>
          <div className="text-center p-4 bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-white">99%</div>
            <div className="text-sm text-gray-400">Avg. Proficiency</div>
          </div>
          <div className="text-center p-4 bg-gray-800/30 rounded-xl border border-gray-700">
            <div className="text-3xl font-bold text-white">5+</div>
            <div className="text-sm text-gray-400">Years Experience</div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}