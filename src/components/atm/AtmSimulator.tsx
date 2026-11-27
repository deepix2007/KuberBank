import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, CreditCard, LogOut, ShieldCheck } from 'lucide-react';
import {
  ATMScreen,
  BankAccount,
  NotificationKind,
  NotificationMessage,
  ReceiptData,
  Transaction,
} from '../../types/banking';
import {
  computeNoteBreakdown,
  formatINR,
  generateReferenceId,
  loadAccounts,
  maskCardNumber,
  resetAccounts,
  saveAccounts,
} from '../../data/demoAccounts';
import { NotificationBanner } from './NotificationBanner';
import { AtmLogin } from './AtmLogin';
import { AtmDashboard } from './AtmDashboard';
import { AtmWithdraw } from './AtmWithdraw';
import { AtmDeposit } from './AtmDeposit';
import { AtmBalance } from './AtmBalance';
import { AtmStatement } from './AtmStatement';
import { AtmChangePin } from './AtmChangePin';

interface AtmSimulatorProps {
  onExitToLanding: () => void;
}

const MAX_PIN_ATTEMPTS = 3;

export const AtmSimulator: React.FC<AtmSimulatorProps> = ({
  onExitToLanding,
}) => {
  const [accounts, setAccounts] = useState<BankAccount[]>(() => loadAccounts());
  const [activeAccountId, setActiveAccountId] = useState<string | null>(null);
  const [screen, setScreen] = useState<ATMScreen>('login');
  const [notification, setNotification] = useState<NotificationMessage | null>(
    null
  );
  const [failedAttempts, setFailedAttempts] = useState<number>(0);

  const activeAccount = useMemo(
    () => accounts.find((acc) => acc.id === activeAccountId) ?? null,
    [accounts, activeAccountId]
  );

  const locked = failedAttempts >= MAX_PIN_ATTEMPTS;

  useEffect(() => {
    saveAccounts(accounts);
  }, [accounts]);

  const notify = (kind: NotificationKind, title: string, message: string) => {
    setNotification({
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      kind,
      title,
      message,
    });
  };

  const handleLogin = (cardNumber: string, pin: string): boolean => {
    if (locked) {
      notify(
        'error',
        'Terminal Locked',
        'Too many incorrect PIN attempts. Reset the security lock to continue.'
      );
      return false;
    }

    if (cardNumber.length !== 16) {
      notify(
        'error',
        'Invalid Card Number',
        'Please enter a valid 16-digit Kuber Bank ATM card number.'
      );
      return false;
    }

    if (!/^\d{4}$/.test(pin)) {
      notify(
        'error',
        'Invalid PIN Format',
        'Please enter your 4-digit numeric ATM PIN.'
      );
      return false;
    }

    const matchedCard = accounts.find((acc) => acc.cardNumber === cardNumber);
    if (!matchedCard) {
      notify(
        'error',
        'Card Not Recognized',
        'No Kuber Bank account matches this card number. Try one of the demo cards provided.'
      );
      return false;
    }

    if (matchedCard.pin !== pin) {
      const nextAttempts = failedAttempts + 1;
      setFailedAttempts(nextAttempts);
      const left = Math.max(0, MAX_PIN_ATTEMPTS - nextAttempts);
      notify(
        'error',
        'Incorrect PIN',
        left > 0
          ? `The 4-digit PIN entered is incorrect. ${left} attempt${
              left === 1 ? '' : 's'
            } remaining.`
          : 'Maximum PIN attempts exceeded. Terminal locked for security.'
      );
      return false;
    }

    setFailedAttempts(0);
    setActiveAccountId(matchedCard.id);
    setScreen('dashboard');
    notify(
      'success',
      'Authentication Successful',
      `Welcome back, ${matchedCard.holderName}. Your Kuber Bank ATM session is now active.`
    );
    return true;
  };

  const handleLogout = () => {
    setActiveAccountId(null);
    setScreen('login');
    notify(
      'info',
      'Card Safely Ejected',
      'Your ATM session has ended. Thank you for banking with KUBER BANK.'
    );
  };

  const handleWithdraw = (amount: number): ReceiptData | null => {
    if (!activeAccount) return null;

    if (!Number.isFinite(amount) || amount <= 0) {
      notify(
        'error',
        'Invalid Amount',
        'Please enter a valid withdrawal amount greater than ₹0.'
      );
      return null;
    }

    if (amount % 100 !== 0) {
      notify(
        'error',
        'Denomination Error',
        'Cash withdrawals must be in multiples of ₹100.'
      );
      return null;
    }

    if (amount > activeAccount.dailyWithdrawalLimit) {
      notify(
        'error',
        'Limit Exceeded',
        `Single ATM withdrawal cannot exceed ${formatINR(
          activeAccount.dailyWithdrawalLimit
        )}.`
      );
      return null;
    }

    if (amount > activeAccount.balance) {
      notify(
        'error',
        'Insufficient Balance',
        `Your available balance (${formatINR(
          activeAccount.balance
        )}) is lower than ${formatINR(amount)}.`
      );
      return null;
    }

    const updatedBalance = activeAccount.balance - amount;
    const timestamp = new Date().toISOString();
    const referenceId = generateReferenceId('KBATM');

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      referenceId,
      date: timestamp,
      description: `ATM Cash Withdrawal — ${activeAccount.branchName}`,
      channel: 'ATM Cash',
      type: 'debit',
      amount,
      balanceAfter: updatedBalance,
    };

    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === activeAccount.id
          ? {
              ...acc,
              balance: updatedBalance,
              transactions: [newTx, ...acc.transactions],
            }
          : acc
      )
    );

    notify(
      'success',
      'Cash Dispensed Successfully',
      `${formatINR(amount)} withdrawn. Updated balance: ${formatINR(
        updatedBalance
      )}.`
    );

    return {
      referenceId,
      timestamp,
      operation: 'Cash Withdrawal',
      holderName: activeAccount.holderName,
      maskedCard: maskCardNumber(activeAccount.cardNumber),
      branchName: activeAccount.branchName,
      amount,
      availableBalance: updatedBalance,
      notesBreakdown: computeNoteBreakdown(amount),
    };
  };

  const handleDeposit = (amount: number): ReceiptData | null => {
    if (!activeAccount) return null;

    if (!Number.isFinite(amount) || amount <= 0) {
      notify(
        'error',
        'Invalid Amount',
        'Please enter a valid deposit amount greater than ₹0.'
      );
      return null;
    }

    if (amount % 100 !== 0) {
      notify(
        'error',
        'Denomination Error',
        'Cash deposits must be in multiples of ₹100.'
      );
      return null;
    }

    if (amount > 200000) {
      notify(
        'error',
        'Deposit Limit Exceeded',
        'Maximum single ATM cash deposit is ₹2,00,000.00.'
      );
      return null;
    }

    const updatedBalance = activeAccount.balance + amount;
    const timestamp = new Date().toISOString();
    const referenceId = generateReferenceId('KBDEP');

    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      referenceId,
      date: timestamp,
      description: `ATM Cash Deposit — ${activeAccount.branchName}`,
      channel: 'ATM Cash',
      type: 'credit',
      amount,
      balanceAfter: updatedBalance,
    };

    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === activeAccount.id
          ? {
              ...acc,
              balance: updatedBalance,
              transactions: [newTx, ...acc.transactions],
            }
          : acc
      )
    );

    notify(
      'success',
      'Cash Deposited Successfully',
      `${formatINR(amount)} credited to your account. Updated balance: ${formatINR(
        updatedBalance
      )}.`
    );

    return {
      referenceId,
      timestamp,
      operation: 'Cash Deposit',
      holderName: activeAccount.holderName,
      maskedCard: maskCardNumber(activeAccount.cardNumber),
      branchName: activeAccount.branchName,
      amount,
      availableBalance: updatedBalance,
    };
  };

  const handleChangePin = (
    currentPin: string,
    newPin: string,
    confirmPin: string
  ): boolean => {
    if (!activeAccount) return false;

    if (currentPin !== activeAccount.pin) {
      notify(
        'error',
        'Current PIN Mismatch',
        'The current PIN you entered does not match our records.'
      );
      return false;
    }

    if (!/^\d{4}$/.test(newPin)) {
      notify(
        'error',
        'Invalid New PIN',
        'New ATM PIN must be exactly 4 numeric digits.'
      );
      return false;
    }

    if (newPin === currentPin) {
      notify(
        'error',
        'PIN Unchanged',
        'Your new PIN must be different from your current PIN.'
      );
      return false;
    }

    if (newPin === '0000' || newPin === '1111') {
      notify(
        'error',
        'Weak PIN Rejected',
        'Please choose a stronger 4-digit PIN without repeating all digits.'
      );
      return false;
    }

    if (newPin !== confirmPin) {
      notify(
        'error',
        'PIN Confirmation Failed',
        'New PIN and Confirm New PIN do not match.'
      );
      return false;
    }

    setAccounts((prev) =>
      prev.map((acc) =>
        acc.id === activeAccount.id ? { ...acc, pin: newPin } : acc
      )
    );

    notify(
      'success',
      'ATM PIN Updated',
      'Your 4-digit PIN has been updated and saved for future ATM logins.'
    );
    return true;
  };

  const handleResetDemoData = () => {
    const fresh = resetAccounts();
    setAccounts(fresh);
    setFailedAttempts(0);
    notify(
      'info',
      'Demo Accounts Restored',
      'Initial balances, sample transactions, and default PINs have been restored.'
    );
  };

  const handleUnlockDemo = () => {
    setFailedAttempts(0);
    notify(
      'info',
      'Terminal Unlocked',
      'Security lock cleared. You may authenticate with your demo card and PIN.'
    );
  };

  const screenTitleMap: Record<ATMScreen, string> = {
    login: 'Card Login',
    dashboard: 'Main Menu',
    withdraw: 'Cash Withdrawal',
    deposit: 'Cash Deposit',
    balance: 'Balance Enquiry',
    statement: 'Mini Statement',
    'change-pin': 'Change ATM PIN',
  };

  return (
    <section
      aria-label="Kuber Bank ATM Terminal"
      className="min-h-[calc(100vh-4rem)] py-8 sm:py-12"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* ATM Console Header Strip */}
        <div className="rounded-2xl bg-[#172B45] text-[#F8F6F0] px-5 sm:px-7 py-4 border border-[#C5A15A]/40 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#C5A15A]/15 border border-[#C5A15A]/60 flex items-center justify-center shrink-0">
              <CreditCard className="w-4 h-4 text-[#C5A15A]" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#C5A15A]">
                KUBER BANK SELF-SERVICE ATM
              </p>
              <p className="text-sm font-semibold">
                {screenTitleMap[screen]}
                {activeAccount ? ` · ${activeAccount.holderName}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#F8F6F0]/75 pr-2 border-r border-[#F8F6F0]/15">
              <ShieldCheck className="w-4 h-4 text-[#C5A15A]" />
              <span>Encrypted Session</span>
            </div>

            {activeAccount ? (
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C5A15A] text-[#172B45] text-xs font-bold hover:bg-[#D9BA78] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onExitToLanding}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 text-[#F8F6F0] text-xs font-semibold hover:bg-white/20 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#C5A15A]" />
                <span>Exit ATM</span>
              </button>
            )}
          </div>
        </div>

        {/* Notification Banner */}
        <NotificationBanner
          notification={notification}
          onDismiss={() => setNotification(null)}
        />

        {/* Animated ATM Screen Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {screen === 'login' && (
              <AtmLogin
                accounts={accounts}
                onLogin={handleLogin}
                onResetDemoData={handleResetDemoData}
                locked={locked}
                attemptsRemaining={Math.max(
                  0,
                  MAX_PIN_ATTEMPTS - failedAttempts
                )}
                onUnlockDemo={handleUnlockDemo}
              />
            )}

            {screen === 'dashboard' && activeAccount && (
              <AtmDashboard
                account={activeAccount}
                onSelectScreen={(next) => {
                  setNotification(null);
                  setScreen(next);
                }}
                onLogout={handleLogout}
              />
            )}

            {screen === 'withdraw' && activeAccount && (
              <AtmWithdraw
                account={activeAccount}
                onWithdraw={handleWithdraw}
                onBack={() => {
                  setNotification(null);
                  setScreen('dashboard');
                }}
              />
            )}

            {screen === 'deposit' && activeAccount && (
              <AtmDeposit
                account={activeAccount}
                onDeposit={handleDeposit}
                onBack={() => {
                  setNotification(null);
                  setScreen('dashboard');
                }}
              />
            )}

            {screen === 'balance' && activeAccount && (
              <AtmBalance
                account={activeAccount}
                onNavigate={(next) => {
                  setNotification(null);
                  setScreen(next);
                }}
                onBack={() => {
                  setNotification(null);
                  setScreen('dashboard');
                }}
              />
            )}

            {screen === 'statement' && activeAccount && (
              <AtmStatement
                account={activeAccount}
                onBack={() => {
                  setNotification(null);
                  setScreen('dashboard');
                }}
              />
            )}

            {screen === 'change-pin' && activeAccount && (
              <AtmChangePin
                onChangePin={handleChangePin}
                onBack={() => {
                  setNotification(null);
                  setScreen('dashboard');
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
