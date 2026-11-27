import React, { useState } from 'react';
import {
  CreditCard,
  Delete,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  RotateCcw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { BankAccount } from '../../types/banking';
import { formatCardDisplay, formatINR, maskCardNumber } from '../../data/demoAccounts';

interface AtmLoginProps {
  accounts: BankAccount[];
  onLogin: (cardNumber: string, pin: string) => boolean;
  onResetDemoData: () => void;
  locked: boolean;
  attemptsRemaining: number;
  onUnlockDemo: () => void;
}

export const AtmLogin: React.FC<AtmLoginProps> = ({
  accounts,
  onLogin,
  onResetDemoData,
  locked,
  attemptsRemaining,
  onUnlockDemo,
}) => {
  const [cardInput, setCardInput] = useState('');
  const [pinInput, setPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);

  const handleCardChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
    setCardInput(formatCardDisplay(digits));
  };

  const handlePinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 4);
    setPinInput(digits);
  };

  const handleKeypadDigit = (digit: string) => {
    if (locked) return;
    setPinInput((prev) => (prev.length < 4 ? prev + digit : prev));
  };

  const handleKeypadBackspace = () => {
    setPinInput((prev) => prev.slice(0, -1));
  };

  const handleKeypadClear = () => {
    setPinInput('');
  };

  const handleSelectDemoCard = (account: BankAccount) => {
    setCardInput(formatCardDisplay(account.cardNumber));
    setPinInput(account.pin);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (locked) return;
    const rawCard = cardInput.replace(/\D/g, '');
    onLogin(rawCard, pinInput);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Card & PIN Entry Form */}
      <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#172B45]/10 shadow-sm">
        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#172B45]/10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A6833E]">
              CARD AUTHENTICATION
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#172B45] mt-1">
              Insert Demo Card &amp; Enter PIN
            </h2>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#F8F6F0] border border-[#C5A15A]/40 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5 text-[#172B45]" />
          </div>
        </div>

        {locked ? (
          <div className="rounded-xl bg-red-50 border border-red-200 p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-red-900 font-bold">
              <ShieldCheck className="w-5 h-5 text-red-700" />
              <span>Terminal Temporarily Locked</span>
            </div>
            <p className="text-sm text-red-800 leading-relaxed">
              Three consecutive incorrect PIN attempts were detected. For security,
              this demo session has been paused.
            </p>
            <button
              type="button"
              onClick={onUnlockDemo}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#172B45] text-[#F8F6F0] text-sm font-semibold hover:bg-[#223B5C] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 text-[#C5A15A]" />
              <span>Reset Security Lock</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label
                htmlFor="atm-card-number"
                className="block text-xs font-semibold text-[#172B45] mb-1.5"
              >
                16-Digit ATM Card Number
              </label>
              <div className="relative">
                <CreditCard className="w-4 h-4 text-[#A6833E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="atm-card-number"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  value={cardInput}
                  onChange={handleCardChange}
                  placeholder="4532 8910 3421 7804"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/50 font-mono tabular-nums text-base text-[#172B45] placeholder:text-[#172B45]/35 focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="atm-pin"
                  className="block text-xs font-semibold text-[#172B45]"
                >
                  4-Digit ATM PIN
                </label>
                <span className="text-xs text-[#172B45]/55 tabular-nums">
                  {attemptsRemaining} attempts remaining
                </span>
              </div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#A6833E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="atm-pin"
                  type={showPin ? 'text' : 'password'}
                  inputMode="numeric"
                  maxLength={4}
                  autoComplete="off"
                  value={pinInput}
                  onChange={handlePinChange}
                  placeholder="••••"
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/50 font-mono tabular-nums text-lg tracking-[0.35em] text-[#172B45] placeholder:text-[#172B45]/35 focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25"
                />
                <button
                  type="button"
                  onClick={() => setShowPin((prev) => !prev)}
                  aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#172B45]/60 hover:text-[#172B45] cursor-pointer"
                >
                  {showPin ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Interactive ATM Numeric PIN Pad */}
            <div>
              <p className="text-xs font-medium text-[#172B45]/60 mb-2">
                Virtual ATM Keypad (PIN Entry)
              </p>
              <div className="grid grid-cols-3 gap-2.5 max-w-xs">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                  <button
                    key={digit}
                    type="button"
                    onClick={() => handleKeypadDigit(digit)}
                    className="h-11 rounded-xl bg-[#F8F6F0] border border-[#172B45]/15 font-mono tabular-nums text-base font-semibold text-[#172B45] hover:border-[#C5A15A] hover:bg-white active:scale-[0.97] transition-all cursor-pointer"
                  >
                    {digit}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleKeypadClear}
                  className="h-11 rounded-xl bg-[#F8F6F0] border border-[#172B45]/15 text-xs font-semibold text-[#172B45]/75 hover:border-[#C5A15A] hover:bg-white active:scale-[0.97] transition-all cursor-pointer"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => handleKeypadDigit('0')}
                  className="h-11 rounded-xl bg-[#F8F6F0] border border-[#172B45]/15 font-mono tabular-nums text-base font-semibold text-[#172B45] hover:border-[#C5A15A] hover:bg-white active:scale-[0.97] transition-all cursor-pointer"
                >
                  0
                </button>
                <button
                  type="button"
                  onClick={handleKeypadBackspace}
                  aria-label="Backspace PIN digit"
                  className="h-11 rounded-xl bg-[#F8F6F0] border border-[#172B45]/15 flex items-center justify-center text-[#172B45]/75 hover:border-[#C5A15A] hover:bg-white active:scale-[0.97] transition-all cursor-pointer"
                >
                  <Delete className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-[#172B45] text-[#F8F6F0] text-sm sm:text-base font-semibold hover:bg-[#223B5C] shadow-sm transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
            >
              Authenticate &amp; Access ATM
            </button>
          </form>
        )}
      </div>

      {/* Right: Demo Credentials Quick-Fill Panel */}
      <div className="lg:col-span-5 space-y-5">
        <div className="bg-white rounded-2xl p-6 border border-[#172B45]/10 shadow-sm">
          <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[#172B45]/10">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#A6833E]">
                DEMO CARDS
              </p>
              <h3 className="text-base font-bold text-[#172B45] mt-0.5">
                Quick-Fill Sample Accounts
              </h3>
            </div>
            <UserCheck className="w-5 h-5 text-[#C5A15A]" />
          </div>

          <p className="text-xs sm:text-sm text-[#172B45]/70 mb-4 leading-relaxed">
            Click either card below to populate the card number and PIN automatically,
            or type them manually.
          </p>

          <div className="space-y-3">
            {accounts.map((account) => (
              <button
                key={account.id}
                type="button"
                onClick={() => handleSelectDemoCard(account)}
                className="w-full text-left rounded-xl p-4 bg-[#F8F6F0] border border-[#172B45]/12 hover:border-[#C5A15A] hover:bg-[#F8F6F0]/70 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#172B45] group-hover:text-[#A6833E] transition-colors">
                    {account.holderName}
                  </span>
                  <span className="text-xs font-medium text-[#172B45]/60">
                    {account.accountType}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between text-xs font-mono tabular-nums text-[#172B45]/80">
                  <span>{maskCardNumber(account.cardNumber)}</span>
                  <span>PIN: {account.pin}</span>
                </div>
                <div className="mt-2 pt-2 border-t border-[#172B45]/10 flex items-center justify-between text-xs">
                  <span className="text-[#172B45]/60">Current Balance</span>
                  <span className="font-mono tabular-nums font-semibold text-[#172B45]">
                    {formatINR(account.balance)}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-[#172B45]/10 flex items-center justify-between gap-3">
            <span className="text-xs text-[#172B45]/60">
              Balances &amp; PINs save to localStorage
            </span>
            <button
              type="button"
              onClick={onResetDemoData}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172B45] hover:text-[#A6833E] transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
