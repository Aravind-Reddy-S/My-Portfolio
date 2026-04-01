import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const nameText = "Sangem Aravind Reddy";
const subtitleText = "Building Modern, Scalable Web Applications";

const HeroSection = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const bgX = useTransform(mouseX, [0, window.innerWidth], [-15, 15]);
  const bgY = useTransform(mouseY, [0, window.innerHeight], [-15, 15]);

  const [showName, setShowName] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowName(true), 2000);
    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", handleMove);
    };
  }, [mouseX, mouseY]);

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient bg orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "hsl(270 80% 60%)", x: bgX, y: bgY, top: "-10%", left: "10%" }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full opacity-15 blur-[100px]"
        style={{ background: "hsl(220 90% 60%)", x: bgX, y: bgY, bottom: "5%", right: "10%" }}
      />

      {/* Floating particles */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={i}
          className="floating-particle"
          style={{
            width: 4 + Math.random() * 6,
            height: 4 + Math.random() * 6,
            left: `${15 + Math.random() * 70}%`,
            top: `${15 + Math.random() * 70}%`,
          }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 4 + Math.random() * 4, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}

      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Code tag */}
        <motion.div
          className="inline-block mb-6 px-4 py-1.5 rounded-full border border-primary/30 text-xs font-mono text-primary tracking-widest"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
        >
          FUTURISTIC FULL STACK DEVELOPER
        </motion.div>

        {/* Name - letter by letter */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 leading-tight">
          {showName &&
            nameText.split("").map((char, i) => (
              <motion.span
                key={i}
                className="gradient-text inline-block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, duration: 0.4 }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
        </h1>

        {/* Subtitle - letter by letter */}
        <div className="text-lg md:text-xl text-muted-foreground mb-4 h-8">
          {showName &&
            subtitleText.split("").map((char, i) => (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 + i * 0.02, duration: 0.3 }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
        </div>

        <motion.p
          className="text-muted-foreground max-w-xl mx-auto mb-10 text-sm md:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
        >
          I design and develop futuristic, high-performance web applications.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.8 }}
        >
          <button onClick={scrollToProjects} className="neon-button">
            <span className="relative z-10">View Projects</span>
          </button>
          <button onClick={scrollToContact} className="neon-border-button">
            Get in Touch
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.2 }}
      >
        <span className="text-xs text-muted-foreground font-mono">SCROLL</span>
        <motion.div
          className="w-px h-8 bg-primary/40"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
