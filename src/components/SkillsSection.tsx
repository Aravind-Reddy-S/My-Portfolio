import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Python", "Django"],
  },
  {
    title: "Database",
    skills: ["MongoDB"],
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
              className="glass-panel-hover p-6"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + ci * 0.1 }}
            >
              <h3 className="text-sm font-mono text-primary tracking-wider mb-4">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-mono rounded-md border border-primary/20 text-foreground bg-primary/5 hover:bg-primary/10 hover:border-primary/40 transition-colors"
                  >
                    {skill}
                  </span>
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
