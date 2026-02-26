import { useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';

const NAV_LINKS = [
  { label: 'HOME', to: '/' },
  { label: 'SPECS', to: '/specs' },
  { label: 'RULES', to: '/rules' },
  { label: 'DISCORD', to: 'https://discord.gg/YcnDhb8s', external: true },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <nav
      style={{
        background: '#0a0a0a',
        borderBottom: '4px solid #333',
        padding: '0 16px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          maxWidth: '1200px',
          margin: '0 auto',
          minHeight: '60px',
          flexWrap: 'wrap',
          gap: '8px',
          padding: '8px 0',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            color: '#44aa44',
            fontSize: '13px',
            textDecoration: 'none',
            textShadow: '0 0 8px #44aa44',
            flexShrink: 0,
          }}
        >
          ⛏ Haggu SMP
        </Link>

        {/* Desktop Nav Links */}
        <div
          className="desktop-nav"
          style={{
            display: 'flex',
            gap: '24px',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          {NAV_LINKS.map((link) => {
            if (link.external) {
              return (
                <a
                  key={link.label}
                  href={link.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: '#aaaaaa',
                    fontSize: '10px',
                    textDecoration: 'none',
                    padding: '4px 0',
                    borderBottom: '2px solid transparent',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLAnchorElement).style.color = '#44aa44';
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLAnchorElement).style.color = '#aaaaaa';
                  }}
                >
                  {link.label}
                </a>
              );
            }
            const isActive = currentPath === link.to;
            return (
              <Link
                key={link.label}
                to={link.to}
                style={{
                  color: isActive ? '#44aa44' : '#aaaaaa',
                  fontSize: '10px',
                  textDecoration: 'none',
                  padding: '4px 0',
                  borderBottom: isActive ? '2px solid #44aa44' : '2px solid transparent',
                  transition: 'all 0.15s',
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Right: Player count + hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
          <span style={{ color: '#44aa44', fontSize: '8px', whiteSpace: 'nowrap' }}>
            🟢 100+ Players Online
          </span>
          {/* Hamburger (mobile only) */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            style={{
              background: 'none',
              border: '2px solid #555',
              cursor: 'pointer',
              padding: '6px 8px',
              color: '#fff',
              fontSize: '14px',
              display: 'none',
            }}
            className="hamburger-btn"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          style={{
            background: '#111',
            borderTop: '2px solid #333',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
          className="mobile-nav"
        >
          {NAV_LINKS.map((link) => {
            if (link.external) {
              return (
                <a
                  key={link.label}
                  href={link.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  style={{
                    color: '#aaaaaa',
                    fontSize: '11px',
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </a>
              );
            }
            const isActive = currentPath === link.to;
            return (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: isActive ? '#44aa44' : '#aaaaaa',
                  fontSize: '11px',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
