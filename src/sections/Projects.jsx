import { motion, AnimatePresence, useMotionValue, useAnimationFrame, animate } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    title: "Cosmos Dashboard",
    description: "An interactive, real-time analytics platform built with Next.js and Framer Motion.",
    tags: ["React", "D3.js", "Framer Motion", "Tailwind"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426&ixlib=rb-4.0.3",
    github: "#",
    link: "#"
  },
  {
    title: "Nebula E-Commerce",
    description: "A futuristic e-commerce experience with custom WebGL animations and sleek UI.",
    tags: ["Three.js", "React Three Fiber", "Redux", "Node.js"],
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=2632&ixlib=rb-4.0.3",
    github: "#",
    link: "#"
  },
  {
    title: "Celestial Chat",
    description: "Secure, real-time communication platform using WebSockets and end-to-end encryption.",
    tags: ["React", "Socket.io", "PostgreSQL", "Redis"],
    image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=2531&ixlib=rb-4.0.3",
    github: "#",
    link: "#"
  },
  {
    title: "Aura AI Assistant",
    description: "A voice-powered personal assistant integrated with modern Large Language Models.",
    tags: ["Python", "TensorFlow", "React", "OpenAI"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=2632&ixlib=rb-4.0.3",
    github: "#",
    link: "#"
  }
];

export default function Projects() {
  const [width, setWidth] = useState(0);
  const carousel = useRef();
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (carousel.current) {
        setWidth(carousel.current.scrollWidth - carousel.current.offsetWidth);
    }
  }, []);

  // Sync active dot index
  useEffect(() => {
    const unsubscribe = x.onChange(latest => {
      const cardWidth = 680 + 48; // card + gap (3rem = 48px)
      const index = Math.round(Math.abs(latest) / cardWidth);
      setActiveIndex(Math.min(index, projects.length - 1));
    });
    return () => unsubscribe();
  }, [x]);

  // Smoother Auto-Play using useAnimationFrame
  useAnimationFrame((t, delta) => {
    if (isPaused) return;
    
    let nextValue = x.get() - 0.5; // Slowly scroll
    if (nextValue <= -width) nextValue = 0;
    x.set(nextValue);
  });

  const scrollToIndex = (index) => {
    const cardWidth = 680 + 48;
    const target = -index * cardWidth;
    animate(x, Math.max(target, -width), { type: 'spring', stiffness: 100, damping: 30 });
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 3000); // Resume after manual navigation
  };

  return (
    <section id="projects" className="container" style={{ padding: '2.5rem 0 16rem', overflow: 'hidden' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '1.5rem' }}
      >
        <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Featured <span className="text-gradient">Projects</span></h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '1.5rem auto' }}>
          Explore some of my latest work. Drag to move, or it'll scroll by itself!
        </p>
      </motion.div>

      <div style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
        {/* Horizontal Fades */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '150px', height: '100%', zIndex: 10, pointerEvents: 'none',
          background: 'linear-gradient(to right, var(--bg) 0%, transparent 100%)'
        }} />
        <div style={{
          position: 'absolute', top: 0, right: 0, width: '150px', height: '100%', zIndex: 10, pointerEvents: 'none',
          background: 'linear-gradient(to left, var(--bg) 0%, transparent 100%)'
        }} />

        <motion.div 
          ref={carousel} 
          style={{ cursor: 'grab', width: '100%' }}
          whileTap={{ cursor: 'grabbing' }}
        >
          <motion.div
            drag="x"
            dragConstraints={{ right: 0, left: -width }}
            style={{ 
                x,
                display: 'flex',
                gap: '3rem',
                padding: '2rem 150px' 
            }}
            onDragStart={() => setIsPaused(true)}
            onDragEnd={() => {
                setTimeout(() => setIsPaused(false), 2000);
            }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                style={{
                  minWidth: 'min(92vw, 680px)',
                  width: 'min(92vw, 680px)',
                  height: 'auto'
                }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Functional Slide Indicators */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2rem' }}>
        {projects.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollToIndex(index)}
            style={{
                width: activeIndex === index ? '48px' : '12px',
                height: '6px',
                background: activeIndex === index ? 'var(--primary)' : 'rgba(255,255,255,0.15)',
                borderRadius: '99px',
                transition: '0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                border: 'none',
                cursor: 'pointer',
                padding: 0
            }}
          />
        ))}
      </div>
    </section>
  );
}
