import { motion } from 'framer-motion';
import { Layout, Shield, Cpu, Zap, Database, Smartphone, Palette, Code2 } from 'lucide-react';

const skills = [
  { name: 'UI/UX Design', icon: <Palette size={32} />, description: 'Figma, Adobe XD' },
  { name: 'Frontend Dev', icon: <Layout size={32} />, description: 'React, Next.js, Vue' },
  { name: 'Backend Dev', icon: <Database size={32} />, description: 'Node.js, PostgreSQL' },
  { name: 'App Development', icon: <Smartphone size={32} />, description: 'React Native, Flutter' },
  { name: 'Software Eng', icon: <Code2 size={32} />, description: 'Data Structures, Algos' },
  { name: 'Security', icon: <Shield size={32} />, description: 'OWASP, Web Auth' },
  { name: 'Core Computing', icon: <Cpu size={32} />, description: 'OS, Systems Design' },
  { name: 'Performance', icon: <Zap size={32} />, description: 'Optimized Speed' },
];

export default function Skills() {
  return (
    <section id="skills" className="container" style={{ padding: '2.5rem 0 10rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '2.5rem' }}
      >
        <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>My <span className="text-gradient">Skills</span></h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
          Equipped with a diverse range of technical skills to tackle any developer challenge.
        </p>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '1.5rem',
        maxWidth: '1100px',
        margin: '0 auto'
      }}>
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.6 }}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
            className="glass-card"
            style={{
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              gap: '1rem',
              transition: '0.3s',
              height: '100%'
            }}
          >
            <div style={{ color: 'var(--primary)' }}>{skill.icon}</div>
            <h3 style={{ fontSize: '1.4rem' }}>{skill.name}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{skill.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
