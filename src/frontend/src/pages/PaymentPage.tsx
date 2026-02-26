import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import Navbar from '../components/Navbar';
import { savePayment, getCurrentUser } from '../utils/storage';

export default function PaymentPage() {
  const navigate = useNavigate();
  const [txId, setTxId] = useState('');
  const [error, setError] = useState(false);

  function handleSubmit() {
    if (!txId.trim()) {
      setError(true);
      return;
    }
    setError(false);
    const username = getCurrentUser();
    savePayment({ minecraftUsername: username, transactionId: txId.trim() });
    void navigate({ to: '/thankyou' });
  }

  return (
    <div style={{ minHeight: '100vh', background: '#1a1a1a', color: '#fff' }}>
      <Navbar />

      <main style={{ padding: '40px 24px', maxWidth: '560px', margin: '0 auto' }}>
        <h1
          className="glow-gold"
          style={{
            color: '#ffaa00',
            fontSize: 'clamp(12px, 2.5vw, 20px)',
            textAlign: 'center',
            marginBottom: '32px',
            lineHeight: 1.6,
          }}
        >
          💎 COMPLETE YOUR PAYMENT 💎
        </h1>

        {/* Chest/UPI box */}
        <div className="mc-chest" style={{ marginBottom: '32px' }}>
          {/* UPI ID */}
          <div style={{ marginBottom: '16px' }}>
            <div
              style={{
                color: '#ffaa00',
                fontSize: '10px',
                marginBottom: '8px',
                letterSpacing: '1px',
              }}
            >
              MY UPI ID:
            </div>
            <div
              style={{
                color: '#fff',
                fontSize: '14px',
                letterSpacing: '1px',
                background: '#111',
                padding: '10px 14px',
                border: '2px solid #555',
              }}
            >
              yadavmannan007@okicici
            </div>
          </div>

          <div style={{ borderTop: '2px solid #555', margin: '20px 0' }} />

          {/* Amount */}
          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                color: '#ffaa00',
                fontSize: '10px',
                marginBottom: '8px',
              }}
            >
              AMOUNT
            </div>
            <div
              style={{
                color: '#44aa44',
                fontSize: '28px',
                fontWeight: 'bold',
                textShadow: '0 0 10px #44aa44, 2px 2px 0 #000',
              }}
            >
              ₹129
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div
          style={{
            background: '#222',
            border: '3px solid #444',
            padding: '20px',
            marginBottom: '24px',
          }}
        >
          <div style={{ color: '#ffaa00', fontSize: '10px', marginBottom: '14px' }}>
            INSTRUCTIONS:
          </div>
          {[
            'Pay the amount to above UPI ID',
            'After payment, enter Transaction ID below',
            'Click Verify',
          ].map((step, i) => (
            <div
              key={step}
              style={{
                color: '#aaa',
                fontSize: '9px',
                lineHeight: 1.8,
                marginBottom: '8px',
                display: 'flex',
                gap: '10px',
              }}
            >
              <span style={{ color: '#ffaa00', flexShrink: 0 }}>{i + 1}.</span>
              {step}
            </div>
          ))}
        </div>

        {/* Transaction ID input */}
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="txId" className="mc-label">TRANSACTION ID / UTR *</label>
          <input
            id="txId"
            type="text"
            className={`mc-input${error ? ' error' : ''}`}
            placeholder="Enter your UTR/Transaction ID here"
            value={txId}
            onChange={(e) => {
              setTxId(e.target.value);
              if (error) setError(false);
            }}
          />
          {error && (
            <span style={{ color: '#ff4444', fontSize: '8px', display: 'block', marginTop: '6px' }}>
              Please enter your Transaction ID
            </span>
          )}
        </div>

        {/* Submit */}
        <button
          type="button"
          className="mc-btn mc-btn-green glow-btn-green"
          style={{ width: '100%', fontSize: '11px', padding: '16px', textAlign: 'center' }}
          onClick={handleSubmit}
        >
          ✅ SUBMIT PROOF ✅
        </button>

        {/* Note */}
        <div
          style={{
            color: '#ffcc00',
            fontSize: '9px',
            marginTop: '20px',
            textAlign: 'center',
            lineHeight: 1.8,
            border: '2px solid #664400',
            padding: '12px',
            background: '#1a1100',
          }}
        >
          ⚠ Payment verification takes 5-10 minutes.<br />
          After that we will send you an email.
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
