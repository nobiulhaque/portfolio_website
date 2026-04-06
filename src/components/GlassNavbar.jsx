import { motion } from 'framer-motion';
import { Menu, X, Rocket } from 'lucide-react';
import { useState } from 'react';

export default function GlassNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = ['About', 'Projects', 'Skills', 'Contact'];

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.8, ease: 'easeOut' }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderRadius: '999px',
        padding: '0.75rem 2rem',
        width: 'min(92%, 1160px)',
        position: 'fixed',
        top: '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        backgroundColor: 'var(--nav-bg)',
        backdropFilter: 'blur(12px)',
        border: '1px solid var(--border)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          background: 'var(--primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white'
        }}>
          <Rocket size={20} />
        </div>
        <span style={{ fontWeight: 800, fontSize: '1.4rem', fontFamily: 'var(--font-heading)', color: 'white', letterSpacing: '-0.02em' }}>S.Dev</span>
      </div>

      <ul style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="nav-links">
        {menuItems.map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`} style={{ fontSize: '0.9rem', fontWeight: 500, opacity: 0.7 }} className="hover:opacity-100">{item}</a>
          </li>
        ))}
      </ul>

      <button className="glass py-2 px-6 rounded-full" style={{ borderRadius: '999px', padding: '0.5rem 1.5rem', fontSize: '0.9rem', fontWeight: 600 }}>
        Resume
      </button>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
        }
      `}} />
    </motion.nav>
  );
}
