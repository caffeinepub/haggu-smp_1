import { Link } from '@tanstack/react-router';
import Navbar from '../components/Navbar';
import { getRules } from '../utils/storage';

const CATEGORIES: {
  id: keyof ReturnType<typeof getRules>;
  icon: string;
  label: string;
}[] = [
  { id: 'general', icon: '👤', label: 'GENERAL RULES' },
  { id: 'building', icon: '🏠', label: 'BUILDING RULES' },
  { id: 'economy', icon: '💰', label: 'ECONOMY RULES' },
  { id: 'pvp', icon: '⚔️', label: 'PVP RULES' },
  { id: 'punishment', icon: '🚨', label: 'PUNISHMENT SYSTEM' },
];

export default function RulesPage() {
  const rules = getRules();

  return (
    <div style={{ minHeight: '100vh', background: '#1a1a1a', color: '#fff' }}>
      <Navbar />

      <main style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 24px' }}>
        {/* Header */}
        <h1
          className="glow-gold"
          style={{
            color: '#ffaa00',
            fontSize: 'clamp(12px, 2.5vw, 20px)',
            textAlign: 'center',
            marginBottom: '40px',
            lineHeight: 1.6,
          }}
        >
          📖 HAGGU SMP - OFFICIAL RULE BOOK 📖
        </h1>

        {/* Rule categories */}
        {CATEGORIES.map((cat) => (
          <div
            key={cat.id}
            style={{
              background: '#2d2d2d',
              border: '3px solid #555',
              padding: '20px',
              marginBottom: '16px',
            }}
          >
            {/* Category header */}
            <div
              style={{
                color: '#ffaa00',
                fontSize: '12px',
                borderBottom: '2px solid #ffaa00',
                paddingBottom: '10px',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <span style={{ fontSize: '16px' }}>{cat.icon}</span>
              {cat.label}
            </div>

            {/* Rules list */}
            <ol style={{ margin: 0, padding: '0 0 0 8px', listStyle: 'none' }}>
              {rules[cat.id].map((rule, idx) => (
                <li
                  key={rule}
                  style={{
                    color: '#dddddd',
                    fontSize: '10px',
                    lineHeight: 2,
                    marginBottom: '6px',
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'flex-start',
                  }}
                >
                  <span style={{ color: '#ffaa00', flexShrink: 0, fontSize: '9px' }}>
                    {idx + 1}.
                  </span>
                  {rule}
                </li>
              ))}
            </ol>
          </div>
        ))}

        {/* Footer note */}
        <div
          style={{
            color: '#aaa',
            fontSize: '9px',
            textAlign: 'center',
            marginTop: '24px',
            lineHeight: 2,
            borderTop: '2px solid #333',
            paddingTop: '16px',
          }}
        >
          By joining Haggu SMP, you agree to follow all rules.<br />
          Admins have final say in all disputes.
        </div>

        {/* Back to home */}
        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <Link
            to="/"
            className="mc-btn mc-btn-green"
            style={{ fontSize: '11px', padding: '14px 28px' }}
          >
            🏠 BACK TO HOME
          </Link>
        </div>
      </main>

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
