import { Link } from '@tanstack/react-router';
import Navbar from '../components/Navbar';

export default function ThankYouPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#1a1a1a', color: '#fff' }}>
      <Navbar />

      <main
        style={{
          padding: '40px 24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '32px',
        }}
      >
        {/* Heading */}
        <h1
          className="text-animate-glow"
          style={{
            color: '#44aa44',
            fontSize: 'clamp(14px, 3vw, 24px)',
            textAlign: 'center',
            lineHeight: 1.5,
          }}
        >
          🎉 THANK YOU FOR JOINING! 🎉
        </h1>

        {/* Main info box */}
        <div
          style={{
            background: '#2d2d2d',
            border: '4px solid #44aa44',
            padding: '32px',
            maxWidth: '600px',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <p style={{ color: '#fff', fontSize: '11px', lineHeight: 1.8, margin: 0 }}>
            Your application has been received!
          </p>
          <p style={{ color: '#aaaaaa', fontSize: '10px', lineHeight: 1.8, margin: 0 }}>
            We will verify your payment and send server details to your email within 24 hours.
          </p>
          <p style={{ color: '#ffaa00', fontSize: '10px', lineHeight: 1.8, margin: 0 }}>
            ⚠ Make sure to check your Spam folder.
          </p>
        </div>

        {/* Separator */}
        <div
          style={{
            border: 'none',
            borderTop: '3px solid #333',
            width: '100%',
            maxWidth: '600px',
          }}
        />

        {/* Rules CTA */}
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <p style={{ color: '#aaa', fontSize: '10px', lineHeight: 1.8, margin: 0 }}>
            Meanwhile, please read our Server Rules to avoid any issues.
          </p>
          <Link
            to="/rules"
            className="mc-btn mc-btn-red"
            style={{ fontSize: '11px', padding: '14px 28px' }}
          >
            📜 SERVER RULE BOOK 📜
          </Link>
        </div>

        {/* Discord section */}
        <div
          style={{
            background: '#1a1a2e',
            border: '4px solid #5555dd',
            padding: '24px',
            maxWidth: '600px',
            width: '100%',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          <p style={{ color: '#aaa', fontSize: '10px', margin: 0 }}>
            Join our Discord community:
          </p>
          <a
            href="https://discord.gg/YcnDhb8s"
            target="_blank"
            rel="noopener noreferrer"
            className="mc-btn mc-btn-blue"
            style={{ fontSize: '11px', padding: '14px 28px', display: 'inline-block' }}
          >
            💬 JOIN DISCORD
          </a>
        </div>

        {/* Contact admin */}
        <div
          style={{
            color: '#888',
            fontSize: '9px',
            textAlign: 'center',
            lineHeight: 2,
          }}
        >
          Contact Admin if payment not verified in 24hrs —{' '}
          <a
            href="https://discord.gg/YcnDhb8s"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#5555dd' }}
          >
            Discord
          </a>
        </div>

        {/* Back home */}
        <Link
          to="/"
          className="mc-btn mc-btn-green"
          style={{ fontSize: '10px', padding: '12px 24px' }}
        >
          🏠 BACK TO HOME
        </Link>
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
