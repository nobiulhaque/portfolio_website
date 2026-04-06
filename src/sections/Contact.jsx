import { motion } from 'framer-motion';
import { Send, MapPin, Mail, Phone } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    { icon: <Mail size={24} />, text: 'hello@portfolio.com', label: 'Email' },
    { icon: <Phone size={24} />, text: '+1 (234) 567-890', label: 'Phone' },
    { icon: <MapPin size={24} />, text: 'San Francisco, CA', label: 'Location' },
  ];

  return (
    <section id="contact" className="container" style={{ padding: '4rem 0 10rem' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
        gap: '6rem',
        alignItems: 'center'
      }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ paddingTop: '2rem' }}
        >
          <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', marginBottom: '1.5rem', lineHeight: 1 }}>Let's <span className="text-gradient">Connect</span> & Build Something Great.</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '3.5rem', maxWidth: '480px', lineHeight: 1.7 }}>
            I'm always open to discussing new projects, creative ideas, or being part of your visions. Reach out through the form or via social media.
          </p>

          <div style={{ display: 'grid', gap: '2.5rem' }}>
            {contactInfo.map((info) => (
              <div key={info.label} style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '16px',
                  background: 'var(--primary-glow)',
                  border: '1px solid var(--primary)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {info.icon}
                </div>
                <div>
                  <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '0.25rem' }}>{info.label}</p>
                  <p style={{ fontSize: '1.15rem', fontWeight: 700, color: 'white' }}>{info.text}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="glass-card"
           style={{ padding: '3.5rem 3rem', borderRadius: '32px' }}
        >
          <form style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.15em', opacity: 0.5, paddingLeft: '0.25rem' }}>NAME</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--glass-border)',
                    color: 'white',
                    padding: '1.15rem',
                    borderRadius: '16px',
                    outline: 'none',
                    fontSize: '1rem',
                  }}
                  className="contact-input"
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.15em', opacity: 0.5, paddingLeft: '0.25rem' }}>EMAIL</label>
                <input 
                  type="email" 
                  placeholder="john@example.com" 
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--glass-border)',
                    color: 'white',
                    padding: '1.15rem',
                    borderRadius: '16px',
                    outline: 'none',
                    fontSize: '1rem',
                  }}
                  className="contact-input"
                />
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <label style={{ fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.15em', opacity: 0.5, paddingLeft: '0.25rem' }}>MESSAGE</label>
                <textarea 
                  placeholder="Tell me about your project..." 
                  rows="6"
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid var(--glass-border)',
                    color: 'white',
                    padding: '1.15rem',
                    borderRadius: '16px',
                    outline: 'none',
                    fontSize: '1rem',
                    resize: 'none'
                  }}
                  className="contact-input"
                ></textarea>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                background: 'var(--primary)',
                color: 'white',
                padding: '1.2rem',
                borderRadius: '16px',
                fontWeight: 800,
                fontSize: '1.05rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 8px 32px -8px var(--primary)'
              }}
            >
              Send Message <Send size={20} />
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
