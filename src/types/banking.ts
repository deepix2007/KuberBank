export type TransactionType = 'credit' | 'debit';

export interface Transaction {
  id: string;
  referenceId: string;
  date: string; // ISO string
  description: string;
  channel: 'ATM Cash' | 'UPI' | 'NEFT' | 'POS' | 'Branch';
  type: TransactionType;
  amount: number;
  balanceAfter: number;
}

export interface BankAccount {
  id: string;
  holderName: string;
  cardNumber: string; // 16 digits stored without spaces
  pin: string; // 4-digit PIN
  accountNumber: string;
  accountType: 'Privilege Savings' | 'Wealth Current';
  branchName: string;
  ifscCode: string;
  expiry: string;
  balance: number;
  dailyWithdrawalLimit: number;
  transactions: Transaction[];
}

export type ATMScreen =
  | 'login'
  | 'dashboard'
  | 'withdraw'
  | 'deposit'
  | 'balance'
  | 'statement'
  | 'change-pin';

export type NotificationKind = 'success' | 'error' | 'info';

export interface NotificationMessage {
  id: string;
  kind: NotificationKind;
  title: string;
  message: string;
}

export interface ReceiptData {
  referenceId: string;
  timestamp: string;
  operation: 'Cash Withdrawal' | 'Cash Deposit' | 'Balance Enquiry' | 'PIN Update';
  holderName: string;
  maskedCard: string;
  branchName: string;
  amount?: number;
  availableBalance: number;
  notesBreakdown?: { denomination: number; count: number }[];
}
