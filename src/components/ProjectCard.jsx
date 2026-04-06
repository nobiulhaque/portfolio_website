import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="glass-card"
      style={{
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'row',
        gap: '2rem',
        height: '100%',
        padding: '1.5rem',
        textAlign: 'left',
        transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        borderRadius: '24px',
        alignItems: 'center'
      }}
    >
      <div style={{
        height: '180px',
        minHeight: '180px',
        width: '260px',
        minWidth: '260px',
        borderRadius: '16px',
        backgroundColor: 'var(--primary-glow)',
        background: `linear-gradient(45deg, var(--primary-glow), rgba(255, 255, 255, 0.05))`,
        overflow: 'hidden',
        position: 'relative'
      }}>
        <img 
          src={project.image} 
          alt={project.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100%', justifyContent: 'center' }}>
        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem', lineHeight: 1.1, fontWeight: 800 }}>{project.title}</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.4, marginBottom: '1rem' }}>{project.description}</p>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
          {project.tags.map(tag => (
            <span 
              key={tag} 
              style={{ 
                fontSize: '0.7rem', 
                padding: '0.3rem 0.75rem', 
                background: 'rgba(255, 255, 255, 0.03)', 
                borderRadius: '99px',
                border: '1px solid rgba(255,255,255,0.05)',
                color: 'var(--text-muted)'
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1.25rem', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <Github size={20} style={{ opacity: 0.7 }} className="hover:opacity-100 hover:text-[var(--primary)] transition-all" />
          </a>
          <a href={project.link} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={20} style={{ opacity: 0.7 }} className="hover:opacity-100 hover:text-[var(--primary)] transition-all" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
