import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import riyadImg from '../assets/riyad.png';

export default function Hero() {
  const socialIcons = [
    { icon: <Github size={20} />, link: "https://github.com", label: "GitHub" },
    { icon: <Linkedin size={20} />, link: "https://linkedin.com", label: "LinkedIn" },
    { icon: <Twitter size={20} />, link: "https://twitter.com", label: "Twitter" },
    { icon: <Mail size={20} />, link: "mailto:hello@example.com", label: "Email" },
  ];

  return (
    <section 
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        padding: '6rem 1.5rem 2rem',
        position: 'relative',
        overflow: 'hidden',
        background: 'radial-gradient(circle at 80% 20%, var(--primary-glow), transparent 40%)'
      }}
    >
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '4rem',
        alignItems: 'center',
        width: '100%',
        maxWidth: '1200px'
      }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{
              fontSize: '1.4rem',
              fontWeight: 500,
              color: 'var(--text)',
              marginBottom: '0.5rem'
            }}
          >
            Hello, I'm Riyad,
          </motion.p>
          
          <h1 style={{ 
            fontSize: 'clamp(3.5rem, 10vw, 6.5rem)', 
            marginBottom: '0.5rem', 
            color: 'white', 
            lineHeight: 1,
            fontWeight: 800,
            letterSpacing: '-0.04em'
          }}>
            Full-stack <br/> 
            <span className="text-gradient">Developer</span>
          </h1>
          
          <p style={{ 
            color: 'var(--text)', 
            fontSize: '1.6rem', 
            marginBottom: '2.5rem', 
            fontWeight: 500 
          }}>
            based in Bangladesh.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 15px 35px -10px var(--primary)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'var(--primary)',
                color: 'white',
                padding: '1rem 3rem',
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '1.1rem',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 10px 30px -10px var(--primary)',
                transition: '0.3s'
              }}
            >
              Resume
            </motion.button>
            
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
              {socialIcons.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.link}
                  whileHover={{ y: -4, color: 'var(--primary)', opacity: 1 }}
                  style={{ 
                    color: 'white', 
                    opacity: 0.5, 
                    transition: '0.3s' 
                  }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.8 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ duration: 1, ease: 'easeOut' }}
           style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}
         >
          {/* Decorative Elements */}
          <div style={{
            position: 'absolute',
            top: '-20px',
            right: '20px',
            color: 'var(--primary)',
            fontSize: '2rem',
            fontWeight: 300,
            opacity: 0.5,
            zIndex: 1
          }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <span>+</span>
              <span style={{ marginTop: '12px' }}>+</span>
            </div>
            <div style={{ marginLeft: '12px', marginTop: '-10px' }}>+</div>
          </div>

          <div style={{
              position: 'absolute',
              bottom: '10%',
              left: '-10%',
              width: '100px',
              height: '40px',
              display: 'flex',
              gap: '12px',
              opacity: 0.4
          }}>
              {[1,2,3,4].map(i => (
                  <div key={i} style={{ width: '4px', height: '100%', background: 'var(--primary)', transform: 'skewX(-20deg)' }} />
              ))}
          </div>

          {/* Decorative Ring */}
          <div style={{
            position: 'absolute',
            width: '108%',
            height: '108%',
            borderRadius: '50%',
            border: '1px solid var(--primary-glow)',
            zIndex: -1,
            opacity: 0.5
          }} />
          
          <div style={{
            width: 'min(100%, 480px)',
            aspectRatio: '1',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '3px solid rgba(255,255,255,0.05)',
            boxShadow: '0 40px 100px -20px rgba(0,0,0,0.8)',
            position: 'relative',
            zIndex: 0
          }}>
            <img 
              src={riyadImg} 
              alt="Riyad" 
              style={{ 
                width: '100%', 
                height: '100%', 
                objectFit: 'cover',
                filter: 'contrast(1.05) brightness(1.1)'
              }} 
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
