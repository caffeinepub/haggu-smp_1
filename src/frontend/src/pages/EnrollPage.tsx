import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import Navbar from '../components/Navbar';
import { saveApplication, setCurrentUser } from '../utils/storage';
import type { Application } from '../utils/storage';

type FormData = Omit<Application, 'id' | 'timestamp' | 'status'>;

const INITIAL: FormData = {
  fullName: '',
  instagramId: '',
  minecraftUsername: '',
  email: '',
  edition: 'Java Edition',
  age: 0,
  howFound: 'Discord',
  whyJoin: '',
};

export default function EnrollPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormData>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const errs: Partial<Record<keyof FormData, boolean>> = {};
    if (!form.fullName.trim()) errs.fullName = true;
    if (!form.instagramId.trim()) errs.instagramId = true;
    if (!form.minecraftUsername.trim()) errs.minecraftUsername = true;
    if (!form.email.trim() || !form.email.includes('@')) errs.email = true;
    if (!form.age || form.age < 10 || form.age > 99) errs.age = true;
    if (!form.whyJoin.trim()) errs.whyJoin = true;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    saveApplication(form);
    setCurrentUser(form.minecraftUsername);
    setSubmitted(true);

    setTimeout(() => {
      void navigate({ to: '/payment' });
    }, 1500);
  }

  function inputClass(field: keyof FormData) {
    return `mc-input${errors[field] ? ' error' : ''}`;
  }

  return (
    <div style={{ minHeight: '100vh', background: '#1a1a1a', color: '#fff' }}>
      <Navbar />

      <main style={{ padding: '40px 24px' }}>
        <h1
          className="glow-gold"
          style={{
            color: '#ffaa00',
            fontSize: 'clamp(11px, 2vw, 18px)',
            textAlign: 'center',
            marginBottom: '32px',
            lineHeight: 1.6,
          }}
        >
          📋 JOIN HAGGU SMP - APPLICATION FORM
        </h1>

        <form
          onSubmit={handleSubmit}
          style={{
            maxWidth: '600px',
            margin: '0 auto',
            background: '#2d2d2d',
            border: '4px solid #555',
            padding: '32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="mc-label">FULL NAME *</label>
            <input
              id="fullName"
              type="text"
              className={inputClass('fullName')}
              placeholder="Your real name"
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
            />
            {errors.fullName && (
              <span style={{ color: '#ff4444', fontSize: '8px', display: 'block', marginTop: '4px' }}>
                Required
              </span>
            )}
          </div>

          {/* Instagram ID */}
          <div>
            <label htmlFor="instagramId" className="mc-label">INSTAGRAM ID *</label>
            <input
              id="instagramId"
              type="text"
              className={inputClass('instagramId')}
              placeholder="Your Insta handle"
              value={form.instagramId}
              onChange={(e) => setForm((p) => ({ ...p, instagramId: e.target.value }))}
            />
            {errors.instagramId && (
              <span style={{ color: '#ff4444', fontSize: '8px', display: 'block', marginTop: '4px' }}>
                Required
              </span>
            )}
          </div>

          {/* Minecraft Username */}
          <div>
            <label htmlFor="minecraftUsername" className="mc-label">MINECRAFT USERNAME *</label>
            <input
              id="minecraftUsername"
              type="text"
              className={inputClass('minecraftUsername')}
              placeholder="Your in-game name"
              value={form.minecraftUsername}
              onChange={(e) => setForm((p) => ({ ...p, minecraftUsername: e.target.value }))}
            />
            {errors.minecraftUsername && (
              <span style={{ color: '#ff4444', fontSize: '8px', display: 'block', marginTop: '4px' }}>
                Required
              </span>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="mc-label">EMAIL ADDRESS *</label>
            <input
              id="email"
              type="email"
              className={inputClass('email')}
              placeholder="Where to send server details"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            />
            {errors.email && (
              <span style={{ color: '#ff4444', fontSize: '8px', display: 'block', marginTop: '4px' }}>
                Valid email required
              </span>
            )}
          </div>

          {/* Edition */}
          <div>
            <label htmlFor="edition" className="mc-label">EDITION *</label>
            <select
              id="edition"
              className="mc-input"
              value={form.edition}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  edition: e.target.value as Application['edition'],
                }))
              }
            >
              <option>Java Edition</option>
              <option>Pocket Edition</option>
              <option>Both</option>
            </select>
          </div>

          {/* Age */}
          <div>
            <label htmlFor="age" className="mc-label">AGE *</label>
            <input
              id="age"
              type="number"
              className={inputClass('age')}
              placeholder="Your age"
              min={10}
              max={99}
              value={form.age === 0 ? '' : form.age}
              onChange={(e) => setForm((p) => ({ ...p, age: Number(e.target.value) }))}
            />
            {errors.age && (
              <span style={{ color: '#ff4444', fontSize: '8px', display: 'block', marginTop: '4px' }}>
                Age must be between 10-99
              </span>
            )}
          </div>

          {/* How Found */}
          <div>
            <label htmlFor="howFound" className="mc-label">HOW DID YOU FIND US? *</label>
            <select
              id="howFound"
              className="mc-input"
              value={form.howFound}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  howFound: e.target.value as Application['howFound'],
                }))
              }
            >
              <option>Discord</option>
              <option>Instagram</option>
              <option>Friend</option>
              <option>Other</option>
            </select>
          </div>

          {/* Why Join */}
          <div>
            <label htmlFor="whyJoin" className="mc-label">WHY DO YOU WANT TO JOIN? *</label>
            <textarea
              id="whyJoin"
              className={inputClass('whyJoin')}
              rows={4}
              placeholder="Tell us why you'd be a great addition"
              value={form.whyJoin}
              onChange={(e) => setForm((p) => ({ ...p, whyJoin: e.target.value }))}
            />
            {errors.whyJoin && (
              <span style={{ color: '#ff4444', fontSize: '8px', display: 'block', marginTop: '4px' }}>
                Required
              </span>
            )}
          </div>

          {/* Success Message */}
          {submitted && (
            <div
              style={{
                background: '#1a3a1a',
                border: '2px solid #44aa44',
                padding: '12px',
                color: '#44aa44',
                fontSize: '10px',
                textAlign: 'center',
              }}
            >
              ✅ Form submitted! Now complete payment.
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="mc-btn mc-btn-green"
            style={{ width: '100%', fontSize: '11px', padding: '16px', textAlign: 'center' }}
            disabled={submitted}
          >
            {submitted ? '⏳ REDIRECTING...' : '👉 COMPLETE REGISTRATION 👉'}
          </button>
        </form>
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
