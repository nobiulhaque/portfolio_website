import { Rocket } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      width: '100%',
      padding: '6rem 0',
      textAlign: 'center',
      borderTop: '1px solid var(--border)',
      background: 'var(--bg)',
      fontSize: '0.9rem',
      color: 'var(--text-muted)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '2.5rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '10px',
            background: 'var(--primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <Rocket size={18} />
          </div>
          <span style={{ fontWeight: 800, fontSize: '1.4rem', color: 'white', letterSpacing: '-0.02em', fontFamily: 'var(--font-heading)' }}>S.Dev</span>
        </div>

        <nav style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="#about" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: '0.3s' }} className="hover:text-white">About</a>
          <a href="#projects" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: '0.3s' }} className="hover:text-white">Projects</a>
          <a href="#skills" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: '0.3s' }} className="hover:text-white">Skills</a>
          <a href="#contact" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: '0.3s' }} className="hover:text-white">Contact</a>
        </nav>

        <p style={{ opacity: 0.5, fontSize: '0.85rem' }}>&copy; {currentYear} S.Dev Portfolio. Made with ❤️ and React.</p>
      </div>
    </footer>
  );
}
