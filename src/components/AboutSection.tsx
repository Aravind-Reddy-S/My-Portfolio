import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Zap, Palette, Rocket } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Full Stack", desc: "End-to-end web development" },
  { icon: Palette, label: "Futuristic UI", desc: "Interactive, modern designs" },
  { icon: Zap, label: "Performance", desc: "Optimized user experiences" },
  { icon: Rocket, label: "Always Learning", desc: "Continuously improving skills" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-5xl" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-mono text-primary tracking-widest mb-4 block">01 — ABOUT</span>
          <h2 className="section-heading mb-8">About Me</h2>
        </motion.div>

        <motion.p
          className="text-muted-foreground text-lg leading-relaxed mb-12 max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          I'm a passionate full stack developer focused on building modern, scalable web applications. 
          With a strong interest in futuristic UI and interactive design, I bring ideas to life through 
          clean code and creative thinking. Always learning, always improving.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              className="glass-panel-hover p-6 text-center group relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              whileHover={{ scale: 1.05, rotateX: 5, rotateY: -5 }}
              style={{ transformStyle: "preserve-3d", perspective: 600 }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "radial-gradient(circle at 50% 30%, hsl(var(--primary) / 0.15) 0%, transparent 70%)" }}
              />
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <item.icon className="w-6 h-6 text-primary mx-auto mb-3 relative z-10" />
              </motion.div>
              <h3 className="text-sm font-semibold text-foreground mb-1 relative z-10">{item.label}</h3>
              <p className="text-xs text-muted-foreground relative z-10">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
