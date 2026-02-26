import { Link } from '@tanstack/react-router';
import Navbar from '../components/Navbar';

const SPECS = [
  {
    id: 'processor',
    icon: '🎮',
    label: 'PROCESSOR',
    value: '20 Core CPU',
    sub: 'Beast Mode Activated',
  },
  {
    id: 'memory',
    icon: '💾',
    label: 'MEMORY',
    value: '80GB RAM',
    sub: 'Zero Lag Gameplay',
  },
  {
    id: 'storage',
    icon: '📦',
    label: 'STORAGE',
    value: '140GB SSD',
    sub: 'Space for Everyone',
  },
  {
    id: 'uptime',
    icon: '⏰',
    label: 'UPTIME',
    value: '24/7',
    sub: 'Never Sleeps',
  },
];

const ACHIEVEMENTS = [
  '99.9% Uptime Record',
  '0 Lag Even with 100 Players',
  'Daily Backups - No Wipes',
  'Dedicated Admin Support',
  'Anti-Cheat Protection',
  'Custom Plugins',
];

export default function SpecsPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#1a1a1a', color: '#fff' }}>
      <Navbar />

      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Heading */}
        <h1
          className="glow-gold"
          style={{
            color: '#ffaa00',
            fontSize: 'clamp(14px, 3vw, 24px)',
            textAlign: 'center',
            marginBottom: '40px',
            lineHeight: 1.5,
          }}
        >
          ⚡ SERVER SPECIFICATIONS ⚡
        </h1>

        {/* Spec Boxes Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '16px',
            marginBottom: '40px',
          }}
        >
          {SPECS.map((spec) => (
            <div
              key={spec.id}
              className="mc-box"
              style={{ textAlign: 'center' }}
            >
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>{spec.icon}</div>
              <div
                style={{
                  color: '#ffaa00',
                  fontSize: '11px',
                  marginBottom: '12px',
                  letterSpacing: '1px',
                }}
              >
                {spec.label}
              </div>
              <div
                style={{
                  color: '#fff',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  marginBottom: '10px',
                }}
              >
                {spec.value}
              </div>
              <div
                style={{
                  color: '#44aa44',
                  fontSize: '9px',
                  fontStyle: 'italic',
                }}
              >
                {spec.sub}
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div
          style={{
            background: '#222',
            border: '4px solid #444',
            padding: '28px',
            marginBottom: '40px',
          }}
        >
          <h2
            style={{
              color: '#ffaa00',
              fontSize: '13px',
              marginBottom: '24px',
              borderBottom: '2px solid #ffaa00',
              paddingBottom: '10px',
            }}
          >
            🏆 SERVER ACHIEVEMENTS
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {ACHIEVEMENTS.map((ach) => (
              <div
                key={ach}
                style={{
                  color: '#aaffaa',
                  fontSize: '10px',
                  lineHeight: 1.8,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <span style={{ color: '#44aa44', fontSize: '12px' }}>✅</span>
                {ach}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <Link
            to="/enroll"
            className="mc-btn mc-btn-green glow-btn-green"
            style={{ fontSize: '13px', padding: '18px 40px' }}
          >
            🔰 ENROLL NOW 🔰
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          background: '#0a0a0a',
          borderTop: '4px solid #333',
          padding: '16px',
          textAlign: 'center',
          color: '#aaa',
          fontSize: '9px',
          marginTop: '40px',
        }}
      >
        © 2026. Built with ❤ using{' '}
        <a
          href="https://caffeine.ai"
          style={{ color: '#44aa44' }}
          target="_blank"
          rel="noopener noreferrer"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
