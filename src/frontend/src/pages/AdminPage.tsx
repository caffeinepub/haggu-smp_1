import { useState } from 'react';
import Navbar from '../components/Navbar';
import {
  getApplications,
  getPayments,
  getRules,
  saveRules,
  updateApplicationStatus,
  updatePaymentStatus,
  DEFAULT_RULES,
} from '../utils/storage';
import type { Application, Payment, Rules } from '../utils/storage';

const ADMIN_PASSWORD = '8076769174';

type Tab = 'applications' | 'payments' | 'rules' | 'statistics';

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === 'Verified'
      ? 'mc-badge-verified'
      : status === 'Rejected'
        ? 'mc-badge-rejected'
        : 'mc-badge-pending';
  return <span className={cls}>{status}</span>;
}

// ─── Applications Tab ───────────────────────────────────────────────────────
function ApplicationsTab() {
  const [apps, setApps] = useState<Application[]>(getApplications);

  function handleStatus(id: string, status: Application['status']) {
    updateApplicationStatus(id, status);
    setApps(getApplications());
  }

  if (apps.length === 0) {
    return (
      <div style={{ color: '#aaa', fontSize: '11px', textAlign: 'center', padding: '40px 0' }}>
        No applications yet.
      </div>
    );
  }

  return (
    <div>
      <h2 className="mc-section-header" style={{ marginBottom: '20px' }}>
        📋 ALL APPLICATIONS ({apps.length})
      </h2>
      <div className="mc-table-wrapper">
        <table className="mc-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Instagram</th>
              <th>MC Username</th>
              <th>Email</th>
              <th>Edition</th>
              <th>Age</th>
              <th>How Found</th>
              <th>Why Join</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {apps.map((app, i) => (
              <tr key={app.id}>
                <td>{i + 1}</td>
                <td>{app.fullName}</td>
                <td>{app.instagramId}</td>
                <td>{app.minecraftUsername}</td>
                <td>{app.email}</td>
                <td>{app.edition}</td>
                <td>{app.age}</td>
                <td>{app.howFound}</td>
                <td style={{ maxWidth: '160px' }}>{app.whyJoin}</td>
                <td style={{ whiteSpace: 'nowrap' }}>{app.timestamp}</td>
                <td>
                  <StatusBadge status={app.status} />
                </td>
                <td style={{ whiteSpace: 'nowrap' }}>
                  <button
                    type="button"
                    className="mc-btn mc-btn-green mc-btn-sm"
                    style={{ marginRight: '4px' }}
                    onClick={() => handleStatus(app.id, 'Verified')}
                  >
                    ✅
                  </button>
                  <button
                    type="button"
                    className="mc-btn mc-btn-red mc-btn-sm"
                    onClick={() => handleStatus(app.id, 'Rejected')}
                  >
                    ❌
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Payments Tab ────────────────────────────────────────────────────────────
function PaymentsTab() {
  const [pays, setPays] = useState<Payment[]>(getPayments);

  function handleVerify(id: string) {
    updatePaymentStatus(id, 'Verified');
    setPays(getPayments());
  }

  if (pays.length === 0) {
    return (
      <div style={{ color: '#aaa', fontSize: '11px', textAlign: 'center', padding: '40px 0' }}>
        No payments yet.
      </div>
    );
  }

  return (
    <div>
      <h2 className="mc-section-header" style={{ marginBottom: '20px' }}>
        💰 PAYMENT PROOFS ({pays.length})
      </h2>
      <div className="mc-table-wrapper">
        <table className="mc-table">
          <thead>
            <tr>
              <th>#</th>
              <th>MC Username</th>
              <th>Transaction ID</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pays.map((pay, i) => (
              <tr key={pay.id}>
                <td>{i + 1}</td>
                <td>{pay.minecraftUsername}</td>
                <td>{pay.transactionId}</td>
                <td style={{ whiteSpace: 'nowrap' }}>{pay.timestamp}</td>
                <td>
                  <StatusBadge status={pay.status} />
                </td>
                <td>
                  {pay.status === 'Pending' ? (
                    <button
                      type="button"
                      className="mc-btn mc-btn-green mc-btn-sm"
                      onClick={() => handleVerify(pay.id)}
                    >
                      ✅ Verify
                    </button>
                  ) : (
                    <span style={{ color: '#44aa44', fontSize: '8px' }}>Done</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Rules Tab ───────────────────────────────────────────────────────────────
function RulesTab() {
  const initial = getRules();
  const [general, setGeneral] = useState(initial.general.join('\n'));
  const [building, setBuilding] = useState(initial.building.join('\n'));
  const [economy, setEconomy] = useState(initial.economy.join('\n'));
  const [pvp, setPvp] = useState(initial.pvp.join('\n'));
  const [punishment, setPunishment] = useState(initial.punishment.join('\n'));
  const [saved, setSaved] = useState(false);

  function handleSave() {
    const newRules: Rules = {
      general: general.split('\n').filter(Boolean),
      building: building.split('\n').filter(Boolean),
      economy: economy.split('\n').filter(Boolean),
      pvp: pvp.split('\n').filter(Boolean),
      punishment: punishment.split('\n').filter(Boolean),
    };
    saveRules(newRules);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const sections: { label: string; value: string; onChange: (v: string) => void }[] = [
    { label: '👤 GENERAL RULES', value: general, onChange: setGeneral },
    { label: '🏠 BUILDING RULES', value: building, onChange: setBuilding },
    { label: '💰 ECONOMY RULES', value: economy, onChange: setEconomy },
    { label: '⚔️ PVP RULES', value: pvp, onChange: setPvp },
    { label: '🚨 PUNISHMENT SYSTEM', value: punishment, onChange: setPunishment },
  ];

  return (
    <div>
      <h2 className="mc-section-header" style={{ marginBottom: '20px' }}>
        📝 EDIT SERVER RULES
      </h2>
      <p style={{ color: '#aaa', fontSize: '9px', marginBottom: '24px', lineHeight: 1.8 }}>
        One rule per line. Changes saved to local storage and visible on the Rules page.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {sections.map((sec) => (
          <div key={sec.label}>
            <div style={{ color: '#ffaa00', fontSize: '10px', marginBottom: '8px' }}>
              {sec.label}
            </div>
            <textarea
              className="mc-input"
              rows={5}
              value={sec.value}
              onChange={(e) => sec.onChange(e.target.value)}
              style={{ fontSize: '9px', lineHeight: 1.8 }}
            />
          </div>
        ))}
      </div>

      <div style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button
          type="button"
          className="mc-btn mc-btn-green"
          style={{ fontSize: '11px', padding: '14px 28px' }}
          onClick={handleSave}
        >
          💾 SAVE ALL RULES
        </button>
        {saved && (
          <span style={{ color: '#44aa44', fontSize: '10px' }}>✅ Rules saved!</span>
        )}
      </div>
    </div>
  );
}

// ─── Statistics Tab ──────────────────────────────────────────────────────────
function StatisticsTab() {
  const apps = getApplications();
  const pays = getPayments();
  const totalApps = apps.length;
  const totalPays = pays.length;
  const pendingPays = pays.filter((p) => p.status === 'Pending').length;
  const verifiedApps = apps.filter((a) => a.status === 'Verified').length;

  const stats = [
    { icon: '📋', label: 'Total Applications', value: totalApps, color: '#ffaa00' },
    { icon: '💰', label: 'Total Payments', value: totalPays, color: '#44aa44' },
    { icon: '⏳', label: 'Pending Verifications', value: pendingPays, color: '#ffcc00' },
    { icon: '✅', label: 'Verified Members', value: verifiedApps, color: '#2ecc71' },
  ];

  return (
    <div>
      <h2 className="mc-section-header" style={{ marginBottom: '24px' }}>
        📊 SERVER STATISTICS
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '16px',
        }}
      >
        {stats.map((s) => (
          <div key={s.label} className="mc-stat-box">
            <div style={{ fontSize: '28px', marginBottom: '8px' }}>{s.icon}</div>
            <div
              style={{
                color: s.color,
                fontSize: '36px',
                marginBottom: '10px',
                textShadow: `0 0 10px ${s.color}`,
              }}
            >
              {s.value}
            </div>
            <div style={{ color: '#ffaa00', fontSize: '8px', lineHeight: 1.6 }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Admin Page ─────────────────────────────────────────────────────────
export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('applications');

  function handleLogin() {
    if (password === ADMIN_PASSWORD) {
      setLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('❌ Wrong password! Try again.');
    }
  }

  function handleLogout() {
    setLoggedIn(false);
    setPassword('');
    setLoginError('');
    setActiveTab('applications');
  }

  function handlePasswordKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') handleLogin();
  }

  if (!loggedIn) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#0a0a0a',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Navbar />
        <div
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 24px',
          }}
        >
          <div
            style={{
              background: '#1a1a1a',
              border: '4px solid #333',
              padding: '48px 40px',
              maxWidth: '400px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
            }}
          >
            <h1
              className="glow-gold"
              style={{
                color: '#ffaa00',
                fontSize: '16px',
                textAlign: 'center',
                lineHeight: 1.5,
              }}
            >
              🔐 ADMIN PANEL LOGIN
            </h1>

            <div>
              <label htmlFor="adminPassword" className="mc-label">PASSWORD</label>
              <input
                id="adminPassword"
                type="password"
                className="mc-input"
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (loginError) setLoginError('');
                }}
                onKeyDown={handlePasswordKeyDown}
              />
            </div>

            <button
              type="button"
              className="mc-btn mc-btn-green"
              style={{ width: '100%', fontSize: '12px', padding: '16px' }}
              onClick={handleLogin}
            >
              🚪 LOGIN
            </button>

            {loginError && (
              <div
                style={{
                  color: '#ff4444',
                  fontSize: '10px',
                  textAlign: 'center',
                  border: '2px solid #882222',
                  padding: '10px',
                  background: '#1a0000',
                }}
              >
                {loginError}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Dashboard
  const TABS: { id: Tab; label: string }[] = [
    { id: 'applications', label: '📋 APPLICATIONS' },
    { id: 'payments', label: '💰 PAYMENTS' },
    { id: 'rules', label: '📝 EDIT RULES' },
    { id: 'statistics', label: '📊 STATISTICS' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#1a1a1a', color: '#fff' }}>
      <Navbar />

      {/* Dashboard Header */}
      <div
        style={{
          background: '#0a0a0a',
          borderBottom: '4px solid #333',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <h1
          className="glow-gold"
          style={{
            color: '#ffaa00',
            fontSize: 'clamp(10px, 2vw, 16px)',
            margin: 0,
          }}
        >
          🛠️ ADMIN DASHBOARD - HAGGU SMP
        </h1>
        <button
          type="button"
          className="mc-btn mc-btn-red mc-btn-sm"
          onClick={handleLogout}
          style={{ fontSize: '9px' }}
        >
          🚪 LOGOUT
        </button>
      </div>

      {/* Tab bar */}
      <div
        style={{
          display: 'flex',
          borderBottom: '3px solid #333',
          background: '#111',
          overflowX: 'auto',
        }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: activeTab === tab.id ? '#44aa44' : '#2d2d2d',
              color: activeTab === tab.id ? '#fff' : '#aaa',
              border: 'none',
              borderRight: '2px solid #333',
              padding: '12px 20px',
              cursor: 'pointer',
              fontSize: '9px',
              flexShrink: 0,
              transition: 'all 0.1s',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <main style={{ padding: '32px 24px', maxWidth: '1200px', margin: '0 auto' }}>
        {activeTab === 'applications' && <ApplicationsTab />}
        {activeTab === 'payments' && <PaymentsTab />}
        {activeTab === 'rules' && <RulesTab />}
        {activeTab === 'statistics' && <StatisticsTab />}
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

// Re-export DEFAULT_RULES so it can be tree-shaken
export { DEFAULT_RULES };
