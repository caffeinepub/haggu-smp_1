// ============================================================
// Local Storage helpers for Haggu SMP
// ============================================================

export interface Application {
  id: string;
  fullName: string;
  instagramId: string;
  minecraftUsername: string;
  email: string;
  edition: 'Java Edition' | 'Pocket Edition' | 'Both';
  age: number;
  howFound: 'Discord' | 'Instagram' | 'Friend' | 'Other';
  whyJoin: string;
  timestamp: string;
  status: 'Pending' | 'Verified' | 'Rejected';
}

export interface Payment {
  id: string;
  minecraftUsername: string;
  transactionId: string;
  timestamp: string;
  status: 'Pending' | 'Verified';
}

export interface Rules {
  general: string[];
  building: string[];
  economy: string[];
  pvp: string[];
  punishment: string[];
}

const APPS_KEY = 'haggu_applications';
const PAYMENTS_KEY = 'haggu_payments';
const RULES_KEY = 'haggu_rules';
const CURRENT_USER_KEY = 'haggu_current_user';

export const DEFAULT_RULES: Rules = {
  general: [
    'Be respectful to all players - no toxicity',
    'No hacking, cheating, or x-ray mods',
    'No spamming or advertising',
    'Respect staff decisions',
  ],
  building: [
    "No griefing other players' builds",
    "Don't build within 200 blocks of spawn",
    'No inappropriate builds',
  ],
  economy: [
    'No scamming in trades',
    'Report unfair trades to staff',
    'Shop prices must be reasonable',
  ],
  pvp: [
    'PvP only in designated areas',
    'No camping at spawn',
    'Crystal PvP allowed in warzone',
  ],
  punishment: [
    '1st Offense: Warning',
    '2nd Offense: 1-day mute/kick',
    '3rd Offense: 7-day ban',
    'Severe Offense: Permanent ban',
  ],
};

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeSet<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage might be full
  }
}

// Applications
export function getApplications(): Application[] {
  return safeGet<Application[]>(APPS_KEY, []);
}

export function saveApplication(app: Omit<Application, 'id' | 'timestamp' | 'status'>): Application {
  const apps = getApplications();
  const newApp: Application = {
    ...app,
    id: String(Date.now()),
    timestamp: new Date().toLocaleString(),
    status: 'Pending',
  };
  apps.push(newApp);
  safeSet(APPS_KEY, apps);
  return newApp;
}

export function updateApplicationStatus(id: string, status: 'Pending' | 'Verified' | 'Rejected'): void {
  const apps = getApplications();
  const idx = apps.findIndex((a) => a.id === id);
  if (idx !== -1) {
    apps[idx].status = status;
    safeSet(APPS_KEY, apps);
  }
}

// Payments
export function getPayments(): Payment[] {
  return safeGet<Payment[]>(PAYMENTS_KEY, []);
}

export function savePayment(pay: Omit<Payment, 'id' | 'timestamp' | 'status'>): Payment {
  const payments = getPayments();
  const newPay: Payment = {
    ...pay,
    id: String(Date.now()),
    timestamp: new Date().toLocaleString(),
    status: 'Pending',
  };
  payments.push(newPay);
  safeSet(PAYMENTS_KEY, payments);
  return newPay;
}

export function updatePaymentStatus(id: string, status: 'Pending' | 'Verified'): void {
  const pays = getPayments();
  const idx = pays.findIndex((p) => p.id === id);
  if (idx !== -1) {
    pays[idx].status = status;
    safeSet(PAYMENTS_KEY, pays);
  }
}

// Rules
export function getRules(): Rules {
  return safeGet<Rules>(RULES_KEY, DEFAULT_RULES);
}

export function saveRules(rules: Rules): void {
  safeSet(RULES_KEY, rules);
}

// Session: current minecraft username
export function setCurrentUser(username: string): void {
  try {
    sessionStorage.setItem(CURRENT_USER_KEY, username);
  } catch {
    // ignore
  }
}

export function getCurrentUser(): string {
  try {
    return sessionStorage.getItem(CURRENT_USER_KEY) ?? '';
  } catch {
    return '';
  }
}
