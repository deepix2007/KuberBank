import { BankAccount } from '../types/banking';

const STORAGE_KEY = 'kuber_bank_accounts_v1';

export const INITIAL_ACCOUNTS: BankAccount[] = [
  {
    id: 'acc_aarav',
    holderName: 'Aarav Sharma',
    cardNumber: '4532891034217804',
    pin: '1234',
    accountNumber: 'KB0091847201',
    accountType: 'Privilege Savings',
    branchName: 'Nariman Point, Mumbai',
    ifscCode: 'KUBR0000101',
    expiry: '09/29',
    balance: 148500,
    dailyWithdrawalLimit: 50000,
    transactions: [
      {
        id: 'tx_101',
        referenceId: 'KBATM849201',
        date: '2026-11-26T18:14:00.000Z',
        description: 'ATM Cash Withdrawal — BKC Terminal',
        channel: 'ATM Cash',
        type: 'debit',
        amount: 5000,
        balanceAfter: 148500,
      },
      {
        id: 'tx_102',
        referenceId: 'KBNEFT72019',
        date: '2026-11-24T10:30:00.000Z',
        description: 'Monthly Salary Credit — Zenith Advisory',
        channel: 'NEFT',
        type: 'credit',
        amount: 95000,
        balanceAfter: 153500,
      },
      {
        id: 'tx_103',
        referenceId: 'KBUPI338910',
        date: '2026-11-21T14:22:00.000Z',
        description: 'UPI Transfer — Tata Power Mumbai',
        channel: 'UPI',
        type: 'debit',
        amount: 3420,
        balanceAfter: 58500,
      },
      {
        id: 'tx_104',
        referenceId: 'KBPOS664021',
        date: '2026-11-18T19:45:00.000Z',
        description: 'Taj Mahal Palace Dining — Card POS',
        channel: 'POS',
        type: 'debit',
        amount: 6800,
        balanceAfter: 61920,
      },
      {
        id: 'tx_105',
        referenceId: 'KBATM501822',
        date: '2026-11-12T09:15:00.000Z',
        description: 'ATM Cash Deposit — Nariman Point',
        channel: 'ATM Cash',
        type: 'credit',
        amount: 15000,
        balanceAfter: 68720,
      },
    ],
  },
  {
    id: 'acc_priya',
    holderName: 'Priya Nair',
    cardNumber: '5241670088214912',
    pin: '4321',
    accountNumber: 'KB0048291044',
    accountType: 'Wealth Current',
    branchName: 'Indiranagar, Bengaluru',
    ifscCode: 'KUBR0000204',
    expiry: '11/30',
    balance: 325750,
    dailyWithdrawalLimit: 75000,
    transactions: [
      {
        id: 'tx_201',
        referenceId: 'KBNEFT99104',
        date: '2026-11-25T11:05:00.000Z',
        description: 'Client Retainer Settlement — NEFT',
        channel: 'NEFT',
        type: 'credit',
        amount: 120000,
        balanceAfter: 325750,
      },
      {
        id: 'tx_202',
        referenceId: 'KBATM773109',
        date: '2026-11-22T16:40:00.000Z',
        description: 'ATM Cash Withdrawal — MG Road',
        channel: 'ATM Cash',
        type: 'debit',
        amount: 10000,
        balanceAfter: 205750,
      },
      {
        id: 'tx_203',
        referenceId: 'KBUPI440192',
        date: '2026-11-19T13:12:00.000Z',
        description: 'UPI Payment — Blue Tokai Roasters',
        channel: 'UPI',
        type: 'debit',
        amount: 1250,
        balanceAfter: 215750,
      },
      {
        id: 'tx_204',
        referenceId: 'KBPOS119284',
        date: '2026-11-14T17:55:00.000Z',
        description: 'IndiGo Airlines Booking — Card POS',
        channel: 'POS',
        type: 'debit',
        amount: 14500,
        balanceAfter: 217000,
      },
    ],
  },

  {
    id: 'acc_bsingh',
    holderName: 'B. Singh',
    cardNumber: '6789123456789012',
    pin: '5678',
    accountNumber: 'KB0076543210',
    accountType: 'Privilege Savings',
    branchName: 'Connaught Place, New Delhi',
    ifscCode: 'KUBR0000305',
    expiry: '12/30',
    balance: 25000000,
    dailyWithdrawalLimit: 500000,
    transactions: [],
  },

];

export function loadAccounts(): BankAccount[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ACCOUNTS));
      return INITIAL_ACCOUNTS;
    }
    const parsed = JSON.parse(raw) as BankAccount[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ACCOUNTS));
      return INITIAL_ACCOUNTS;
    }
    return parsed;
  } catch {
    return INITIAL_ACCOUNTS;
  }
}

export function saveAccounts(accounts: BankAccount[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function resetAccounts(): BankAccount[] {
  const fresh = INITIAL_ACCOUNTS.map((acc) => ({
    ...acc,
    transactions: acc.transactions.map((t) => ({ ...t })),
  }));
  saveAccounts(fresh);
  return fresh;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCardDisplay(cardNumber: string): string {
  const digits = cardNumber.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function maskCardNumber(cardNumber: string): string {
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.length < 4) return '••••';
  return `•••• •••• •••• ${digits.slice(-4)}`;
}

export function maskAccountNumber(accountNumber: string): string {
  if (accountNumber.length <= 4) return accountNumber;
  return `XXXXXX${accountNumber.slice(-4)}`;
}

export function generateReferenceId(prefix = 'KBATM'): string {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}${num}`;
}

export function formatDateTime(isoDate: string): { date: string; time: string } {
  const d = new Date(isoDate);
  const date = d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const time = d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
  return { date, time };
}

export function computeNoteBreakdown(amount: number): { denomination: number; count: number }[] {
  const denominations = [500, 200, 100];
  let remaining = amount;
  const breakdown: { denomination: number; count: number }[] = [];

  for (const denom of denominations) {
    const count = Math.floor(remaining / denom);
    if (count > 0) {
      breakdown.push({ denomination: denom, count });
      remaining -= count * denom;
    }
  }
  return breakdown;
}
