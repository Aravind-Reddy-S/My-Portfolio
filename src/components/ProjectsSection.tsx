import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Shield, ShoppingBag, MapPin } from "lucide-react";

const projects = [
  {
    title: "Mahika",
    subtitle: "Chat Guardian Angel",
    desc: "An intelligent safety-focused web application that assists users during distress situations by analyzing behavior and providing emergency support.",
    tech: ["Python", "Django", "Tailwind CSS"],
    features: ["Emergency alert system", "Distress level detection", "FriendHub support system"],
    github: "https://github.com/Aravind-Reddy-S/mahika.git",
    icon: Shield,
    featured: true,
  },
  {
    title: "Shadow Arts",
    subtitle: "E-Commerce Platform",
    desc: "A company-oriented e-commerce website for managing and showcasing products online.",
    tech: ["Python", "Django"],
    features: ["Product listing & management", "Dynamic web pages", "Scalable backend"],
    github: "https://github.com/Aravind-Reddy-S/shadow-arts.git",
    icon: ShoppingBag,
  },
  {
    title: "Village Problems",
    subtitle: "Issue Reporting Platform",
    desc: "A web platform that allows users to report and track local issues digitally.",
    tech: ["Python", "Django"],
    features: ["Complaint submission", "Issue tracking", "User-friendly interface"],
    github: "https://github.com/Aravind-Reddy-S/village_problems.git",
    icon: MapPin,
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-5xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-mono text-primary tracking-widest mb-4 block">03 — PROJECTS</span>
          <h2 className="section-heading mb-12">Featured Work</h2>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className={`glass-panel-hover p-8 group relative overflow-hidden ${project.featured ? "border-primary/30" : ""}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15, type: "spring", stiffness: 80 }}
              whileHover={{ scale: 1.01, rotateY: 1 }}
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            >
              {/* Hover glow */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse at 30% 50%, hsl(var(--primary) / 0.08) 0%, transparent 60%)",
                }}
              />

              <div className="flex flex-col md:flex-row md:items-start gap-6 relative z-10">
                <div className="flex-shrink-0">
                  <motion.div
                    className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <project.icon className="w-5 h-5 text-primary" />
                  </motion.div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                    {project.featured && (
                      <motion.span
                        className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-primary/10 border border-primary/30 text-primary tracking-wider"
                        animate={{ boxShadow: ["0 0 0px hsl(270 80% 60% / 0)", "0 0 12px hsl(270 80% 60% / 0.4)", "0 0 0px hsl(270 80% 60% / 0)"] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        MAIN PROJECT
                      </motion.span>
                    )}
                  </div>
                  <p className="text-sm text-primary/80 font-mono mb-3">{project.subtitle}</p>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{project.desc}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t) => (
                      <span key={t} className="text-xs font-mono px-2 py-1 rounded bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors">
                        {t}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-1 mb-5">
                    {project.features.map((f) => (
                      <li key={f} className="text-xs text-muted-foreground flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-primary hover:text-foreground transition-colors font-mono group/link"
                  >
                    <Github className="w-4 h-4" />
                    View on GitHub
                    <ExternalLink className="w-3 h-3 group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
