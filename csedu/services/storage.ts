
import { Certificate, CertificateStatus, User } from '../types';

const CERT_STORAGE_KEY = 'cs_eduforge_certificates';
const AUTH_KEY = 'cs_eduforge_admin_token';
const USER_KEY = 'cs_eduforge_current_user';
const USERS_DB_KEY = 'cs_eduforge_users_db';
const LOGIN_ATTEMPTS_KEY = 'cs_eduforge_login_attempts';

const MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes

interface LoginAttemptTracker {
  count: number;
  lastAttempt: number;
  lockoutUntil: number;
}

const generateQRCodeUrl = (id: string) => {
  // Construct the verification URL. Since we use HashRouter, we include the #.
  const verifyUrl = `${window.location.origin}/#/verify?id=${id}`;
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(verifyUrl)}`;
};

// Initial Demo Data
const initialCerts: Certificate[] = [
  {
    id: 'CSEF-2024-0001',
    candidateName: 'John Doe',
    programName: 'Full Stack Web Development',
    type: 'Certification',
    duration: '12 Weeks',
    issueDate: '2024-05-15',
    status: CertificateStatus.VERIFIED,
    skillsAcquired: ['React', 'Node.js', 'PostgreSQL', 'Redux'],
    projectInvolvement: 'Lead Developer for the E-Commerce platform project module.',
    qrCode: generateQRCodeUrl('CSEF-2024-0001')
  },
  {
    id: 'CSEF-2024-INT-05',
    candidateName: 'Jane Smith',
    programName: 'Software Engineering Internship',
    type: 'Internship',
    duration: '6 Months',
    issueDate: '2024-06-01',
    status: CertificateStatus.VERIFIED,
    skillsAcquired: ['Agile Methodology', 'API Design', 'Unit Testing'],
    projectInvolvement: 'Contributed to the internal tooling team, focusing on automated deployment scripts.',
    qrCode: generateQRCodeUrl('CSEF-2024-INT-05')
  }
];

export const storageService = {
  getCertificates: (): Certificate[] => {
    const data = localStorage.getItem(CERT_STORAGE_KEY);
    if (!data) {
      localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(initialCerts));
      return initialCerts;
    }
    return JSON.parse(data);
  },

  addCertificate: (cert: Certificate) => {
    const certs = storageService.getCertificates();
    const certWithQR = { ...cert, qrCode: generateQRCodeUrl(cert.id) };
    certs.push(certWithQR);
    localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(certs));
  },

  bulkAddCertificates: (newCerts: Certificate[]) => {
    const certs = storageService.getCertificates();
    const certsWithQR = newCerts.map(c => ({ ...c, qrCode: generateQRCodeUrl(c.id) }));
    const updatedCerts = [...certs, ...certsWithQR];
    localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(updatedCerts));
  },

  updateCertificate: (updatedCert: Certificate) => {
    const certs = storageService.getCertificates();
    const index = certs.findIndex(c => c.id === updatedCert.id);
    if (index !== -1) {
      certs[index] = { ...updatedCert, qrCode: generateQRCodeUrl(updatedCert.id) };
      localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(certs));
    }
  },

  updateCertificateStatus: (id: string, status: CertificateStatus) => {
    const certs = storageService.getCertificates();
    const index = certs.findIndex(c => c.id === id);
    if (index !== -1) {
      certs[index].status = status;
      localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(certs));
    }
  },

  getCertificateById: (id: string): Certificate | undefined => {
    const certs = storageService.getCertificates();
    return certs.find(c => c.id.toUpperCase() === id.toUpperCase());
  },

  // Auth & Users
  getUsers: (): User[] => {
    const data = localStorage.getItem(USERS_DB_KEY);
    return data ? JSON.parse(data) : [];
  },

  registerUser: (name: string, email: string) => {
    const users = storageService.getUsers();
    const newUser: User = { id: Date.now().toString(), name, email, role: 'student' };
    users.push(newUser);
    localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
    return newUser;
  },

  loginUser: (user: User) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    if (user.role === 'admin') {
      localStorage.setItem(AUTH_KEY, 'mock-jwt-token');
    }
    storageService.resetLoginAttempts();
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : null;
  },

  logout: () => {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(AUTH_KEY);
  },

  setAuth: (token: string) => localStorage.setItem(AUTH_KEY, token),
  getAuth: () => localStorage.getItem(AUTH_KEY),
  clearAuth: () => localStorage.removeItem(AUTH_KEY),

  // Rate Limiting Logic
  getLoginAttempts: (): LoginAttemptTracker => {
    const data = localStorage.getItem(LOGIN_ATTEMPTS_KEY);
    return data ? JSON.parse(data) : { count: 0, lastAttempt: 0, lockoutUntil: 0 };
  },

  recordFailedAttempt: () => {
    const tracker = storageService.getLoginAttempts();
    tracker.count += 1;
    tracker.lastAttempt = Date.now();
    if (tracker.count >= MAX_ATTEMPTS) {
      tracker.lockoutUntil = Date.now() + LOCKOUT_DURATION_MS;
    }
    localStorage.setItem(LOGIN_ATTEMPTS_KEY, JSON.stringify(tracker));
    return tracker;
  },

  resetLoginAttempts: () => {
    localStorage.removeItem(LOGIN_ATTEMPTS_KEY);
  },

  getLockoutRemaining: (): number => {
    const tracker = storageService.getLoginAttempts();
    const remaining = tracker.lockoutUntil - Date.now();
    return remaining > 0 ? remaining : 0;
  }
};
