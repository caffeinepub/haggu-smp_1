import { Link } from '@tanstack/react-router';
import Navbar from '../components/Navbar';

/* ── Block definitions ────────────────────────────────────────────── */
type BlockDef = {
  color: string;
  border: string;
  size: number;
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  delay: string;
  dur: string;
  drift?: boolean; // use floatDrift instead of floatBounce
};

const BLOCKS: BlockDef[] = [
  // Left column
  { color: '#44aa44', border: '#2d7a2d', size: 40, left: '1%',  top: '15%',   delay: '0s',    dur: '7s' },
  { color: '#8B4513', border: '#5a2d0c', size: 30, left: '4%',  top: '38%',   delay: '1.5s',  dur: '9s',  drift: true },
  { color: '#00BFFF', border: '#0080aa', size: 50, left: '2%',  top: '62%',   delay: '3s',    dur: '6s' },
  { color: '#44aa44', border: '#2d7a2d', size: 35, left: '9%',  top: '25%',   delay: '0.8s',  dur: '11s', drift: true },
  { color: '#1a0033', border: '#330066', size: 60, left: '7%',  top: '78%',   delay: '2s',    dur: '13s' },
  { color: '#00ff88', border: '#00cc66', size: 30, left: '13%', top: '48%',   delay: '4.5s',  dur: '8s',  drift: true },
  { color: '#ffaa00', border: '#cc7700', size: 45, left: '3%',  bottom: '12%',delay: '1.2s',  dur: '10s' },
  { color: '#8B4513', border: '#5a2d0c', size: 30, left: '16%', top: '8%',    delay: '6s',    dur: '9s',  drift: true },

  // Right column
  { color: '#8B4513', border: '#5a2d0c', size: 45, right: '2%',  top: '12%',   delay: '2s',    dur: '8s' },
  { color: '#00BFFF', border: '#0080aa', size: 35, right: '6%',  top: '40%',   delay: '4s',    dur: '7s',  drift: true },
  { color: '#44aa44', border: '#2d7a2d', size: 50, right: '3%',  top: '65%',   delay: '1s',    dur: '10s' },
  { color: '#ffaa00', border: '#cc7700', size: 40, right: '9%',  top: '28%',   delay: '5s',    dur: '8s',  drift: true },
  { color: '#aa4444', border: '#cc2222', size: 55, right: '14%', top: '55%',   delay: '2.5s',  dur: '12s' },
  { color: '#00ff88', border: '#00cc66', size: 30, right: '5%',  top: '82%',   delay: '3.5s',  dur: '7s',  drift: true },
  { color: '#1a0033', border: '#330066', size: 40, right: '12%', top: '8%',    delay: '0.5s',  dur: '15s' },
  { color: '#8B4513', border: '#5a2d0c', size: 35, right: '18%', bottom: '6%', delay: '7s',    dur: '9s',  drift: true },

  // Center-top & scattered
  { color: '#00BFFF', border: '#0080aa', size: 30, left: '20%', top: '5%',    delay: '3.2s',  dur: '6s' },
  { color: '#44aa44', border: '#2d7a2d', size: 40, right: '22%', top: '3%',   delay: '1.8s',  dur: '11s', drift: true },
  { color: '#ffaa00', border: '#cc7700', size: 35, left: '25%', bottom: '5%', delay: '4.8s',  dur: '8s' },
  { color: '#aa4444', border: '#cc2222', size: 30, right: '28%', bottom: '4%',delay: '2.3s',  dur: '9s',  drift: true },
  { color: '#00ff88', border: '#00cc66', size: 45, left: '30%', top: '2%',    delay: '5.5s',  dur: '14s' },
];

const FEATURES = [
  { icon: '⚡', title: 'BEAST SERVER',    desc: '20 Core CPU, 80GB RAM',         topColor: '#44aa44' },
  { icon: '🛡️', title: 'ANTI-CHEAT',      desc: 'Zero tolerance for hackers',     topColor: '#ffaa00' },
  { icon: '📦', title: 'DAILY BACKUPS',   desc: 'Your progress is safe',           topColor: '#aa4444' },
  { icon: '👑', title: 'ACTIVE ADMINS',   desc: '24/7 dedicated support',          topColor: '#00BFFF' },
];

const STATS = [
  { icon: '💎', label: '100+ Players' },
  { icon: '⚔️', label: 'Zero Lag' },
  { icon: '🏆', label: '24/7 Online' },
];

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#1a1a1a' }}>
      <Navbar />

      {/* ── Hero Section ────────────────────────────── */}
      <div
        style={{
          flex: 1,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 60px)',
          overflow: 'hidden',
        }}
      >
        {/* Background image */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/assets/generated/minecraft-bg.dim_1920x1080.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            imageRendering: 'pixelated',
          }}
        />

        {/* Multi-layer dark overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.78) 100%)',
          }}
        />

        {/* Subtle vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.55) 100%)',
          }}
        />

        {/* ── Floating Blocks ──────────────────────── */}
          {BLOCKS.map((b) => (
          <div
            key={`block-${b.color}-${b.left ?? b.right ?? ''}-${b.top ?? b.bottom ?? ''}`}
            className={b.drift ? 'floating-block-drift' : 'floating-block'}
            style={{
              backgroundColor: b.color,
              borderColor: b.border,
              width: b.size,
              height: b.size,
              left: b.left,
              right: b.right,
              top: b.top,
              bottom: b.bottom,
              animationDelay: b.delay,
              animationDuration: b.dur,
              /* extra glow for TNT */
              ...(b.color === '#aa4444'
                ? { boxShadow: `0 0 12px #cc2222, inset 2px 2px 0 rgba(255,255,255,0.2), inset -2px -2px 0 rgba(0,0,0,0.4)` }
                : {}),
            }}
          />
        ))}

        {/* ── Center Hero Content ───────────────────── */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '32px 24px',
            gap: '20px',
            maxWidth: '720px',
          }}
        >
          {/* Server Online badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(0,0,0,0.7)',
              border: '2px solid #44aa44',
              padding: '8px 18px',
              color: '#44aa44',
              fontSize: '8px',
              letterSpacing: '2px',
            }}
          >
            <span
              className="pulse-dot"
              style={{
                display: 'inline-block',
                width: '10px',
                height: '10px',
                background: '#44aa44',
                boxShadow: '0 0 6px #44aa44',
              }}
            />
            🟢 SERVER ONLINE
          </div>

          {/* Pixel-frame border around title */}
          <div
            style={{
              padding: '18px 28px',
              border: '4px solid #44aa44',
              boxShadow:
                '0 0 0 4px #000, 0 0 0 8px #44aa44, inset 0 0 0 4px rgba(0,0,0,0.5)',
              background: 'rgba(0,0,0,0.4)',
            }}
          >
            <h1
              className="text-animate-glow"
              style={{
                color: '#44aa44',
                fontSize: 'clamp(32px, 8vw, 72px)',
                lineHeight: 1.2,
                margin: 0,
                letterSpacing: '6px',
              }}
            >
              HAGGU SMP
            </h1>
          </div>

          {/* Subtitle */}
          <p
            style={{
              color: '#ffffff',
              fontSize: 'clamp(9px, 1.6vw, 14px)',
              margin: 0,
              maxWidth: '520px',
              lineHeight: 2,
              textShadow: '2px 2px 0 #000',
            }}
          >
            Welcome to the Most Legendary<br />SMP in India!
          </p>

          {/* Stats row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '10px',
              margin: '4px 0',
            }}
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                style={{
                  background: 'rgba(0,0,0,0.65)',
                  border: '2px solid #555',
                  padding: '8px 14px',
                  color: '#ffaa00',
                  fontSize: '8px',
                  letterSpacing: '1px',
                  boxShadow: 'inset 1px 1px 0 rgba(255,255,255,0.08)',
                }}
              >
                {s.icon} {s.label}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', marginTop: '8px' }}>
            <Link
              to="/specs"
              className="mc-btn mc-btn-green glow-btn-green"
              style={{
                fontSize: 'clamp(10px, 1.5vw, 14px)',
                padding: '20px 40px',
                letterSpacing: '2px',
              }}
            >
              ⚔ ENTER THE SMP ⚔
            </Link>

            <Link
              to="/rules"
              className="mc-btn mc-btn-red"
              style={{
                fontSize: 'clamp(9px, 1.3vw, 12px)',
                padding: '16px 28px',
                letterSpacing: '2px',
              }}
            >
              📜 VIEW RULES
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="bounce-down"
          style={{
            position: 'absolute',
            bottom: '24px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 2,
            color: 'rgba(255,255,255,0.6)',
            fontSize: '18px',
            letterSpacing: '0',
            lineHeight: 1,
          }}
        >
          ▼
        </div>
      </div>

      {/* ── Features Strip ──────────────────────────── */}
      <section
        style={{
          background: '#111',
          padding: '48px 24px',
          borderTop: '4px solid #333',
        }}
      >
        <h2
          className="glow-gold"
          style={{
            textAlign: 'center',
            fontSize: 'clamp(10px, 1.8vw, 16px)',
            color: '#ffaa00',
            marginBottom: '36px',
            letterSpacing: '4px',
          }}
        >
          ⚡ WHY HAGGU SMP? ⚡
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            maxWidth: '1000px',
            margin: '0 auto',
          }}
        >
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className={`mc-box feature-card feature-card--${f.title.replace(/\s+/g, '-').toLowerCase()}`}
              style={{
                borderTop: `4px solid ${f.topColor}`,
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '14px',
              }}
            >
              <span style={{ fontSize: '28px', lineHeight: 1 }}>{f.icon}</span>
              <div
                style={{
                  color: f.topColor,
                  fontSize: '9px',
                  letterSpacing: '2px',
                }}
              >
                {f.title}
              </div>
              <div
                style={{
                  color: '#aaa',
                  fontSize: '8px',
                  lineHeight: 1.8,
                }}
              >
                {f.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────── */}
      <footer
        style={{
          background: '#0a0a0a',
          borderTop: '4px solid #333',
          padding: '20px 24px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        <span style={{ color: '#666', fontSize: '8px', letterSpacing: '2px' }}>
          ⛏ HAGGU SMP © 2024
        </span>

        <span
          style={{
            color: '#44aa44',
            fontSize: '10px',
            letterSpacing: '3px',
            textShadow: '0 0 8px #44aa44',
          }}
        >
          JOIN NOW!
        </span>

        <a
          href="https://discord.gg/YcnDhb8s"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: '#5865F2',
            fontSize: '8px',
            letterSpacing: '2px',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          🎮 DISCORD
        </a>
      </footer>
    </div>
  );
}
