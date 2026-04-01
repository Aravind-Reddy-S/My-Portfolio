import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const categories = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Backend",
    skills: ["Python", "Django"],
  },
  {
    title: "Database",
    skills: ["MySQL"],
  },
  {
    title: "Tools",
    skills: ["Git & GitHub", "VS Code", "Debugging"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-5xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-mono text-primary tracking-widest mb-4 block">02 — SKILLS</span>
          <h2 className="section-heading mb-4">What I Can Do</h2>
          <p className="text-muted-foreground mb-12 max-w-xl text-sm">
            Building full-stack web applications, crafting responsive UIs, developing REST APIs, 
            implementing auth systems, and optimizing performance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              className="group glass-panel-hover p-6 relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + ci * 0.1 }}
              whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2 }}
              style={{ transformStyle: "preserve-3d", perspective: 800 }}
            >
              {/* Animated glow on hover */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background: "radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.12) 0%, transparent 70%)",
                }}
              />
              <h3 className="text-sm font-mono text-primary tracking-wider mb-4 relative z-10">{cat.title}</h3>
              <div className="flex flex-wrap gap-2 relative z-10">
                {cat.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-mono rounded-md border border-primary/20 text-foreground bg-primary/5 hover:bg-primary/10 hover:border-primary/40 hover:shadow-[0_0_12px_hsl(var(--primary)/0.3)] transition-all duration-300 cursor-default"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + ci * 0.1 + si * 0.05 }}
                    whileHover={{ scale: 1.1, y: -2 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
