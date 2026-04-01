import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Github, Linkedin } from "lucide-react";

const contacts = [
  {
    icon: Mail,
    label: "Email",
    value: "aravindreddy1916@gmail.com",
    href: "mailto:aravindreddy1916@gmail.com",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Aravind-Reddy-S",
    href: "https://github.com/Aravind-Reddy-S",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Sangem Aravind Reddy",
    href: "https://linkedin.com/in/sangem-aravind-reddy",
  },
];

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-3xl text-center" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-mono text-primary tracking-widest mb-4 block">04 — CONTACT</span>
          <h2 className="section-heading mb-4">Let's build something amazing together</h2>
          <p className="text-muted-foreground mb-12 text-sm">
            I'm always open to new opportunities, collaborations, and conversations.
          </p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {contacts.map((c, i) => (
            <motion.a
              key={c.label}
              href={c.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel-hover p-6 flex flex-col items-center gap-3 flex-1 hoverable group relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              style={{ transformStyle: "preserve-3d", perspective: 600 }}
            >
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.1) 0%, transparent 70%)" }}
              />
              <c.icon className="w-5 h-5 text-primary relative z-10" />
              <span className="text-xs font-mono text-muted-foreground relative z-10">{c.label}</span>
              <span className="text-sm text-foreground relative z-10">{c.value}</span>
            </motion.a>
          ))}
        </div>

        <motion.div
          className="mt-16 pt-8 border-t border-border"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <p className="text-xs text-muted-foreground font-mono">
            Designed & Built by Sangem Aravind Reddy · {new Date().getFullYear()}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
