import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  FileText,
  KeyRound,
  LogOut,
  Wallet,
} from 'lucide-react';
import { ATMScreen, BankAccount } from '../../types/banking';
import {
  formatINR,
  maskAccountNumber,
  maskCardNumber,
} from '../../data/demoAccounts';

interface AtmDashboardProps {
  account: BankAccount;
  onSelectScreen: (screen: Exclude<ATMScreen, 'login' | 'dashboard'>) => void;
  onLogout: () => void;
}

const SERVICE_TILES: {
  screen: Exclude<ATMScreen, 'login' | 'dashboard'>;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    screen: 'withdraw',
    title: 'Cash Withdrawal',
    subtitle: 'Quick denominations or custom INR amount',
    icon: ArrowUpRight,
  },
  {
    screen: 'deposit',
    title: 'Cash Deposit',
    subtitle: 'Instant cash credit to your Kuber account',
    icon: ArrowDownLeft,
  },
  {
    screen: 'balance',
    title: 'Balance Enquiry',
    subtitle: 'View live available and ledger balance',
    icon: Wallet,
  },
  {
    screen: 'statement',
    title: 'Mini Statement',
    subtitle: 'Inspect recent credits, debits & reference IDs',
    icon: FileText,
  },
  {
    screen: 'change-pin',
    title: 'Change ATM PIN',
    subtitle: 'Update your 4-digit security PIN anytime',
    icon: KeyRound,
  },
];

export const AtmDashboard: React.FC<AtmDashboardProps> = ({
  account,
  onSelectScreen,
  onLogout,
}) => {
  return (
    <div className="space-y-6">
      {/* Account Summary Card */}
      <div className="rounded-2xl bg-gradient-to-br from-[#172B45] via-[#1C3454] to-[#0F1E32] text-[#F8F6F0] p-6 sm:p-8 border border-[#C5A15A]/40 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-wider text-[#C5A15A]">
              {account.accountType} · {account.branchName}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Welcome, {account.holderName}
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#F8F6F0]/75 font-mono tabular-nums pt-1">
              <span>Card: {maskCardNumber(account.cardNumber)}</span>
              <span aria-hidden="true" className="text-[#C5A15A]">
                ·
              </span>
              <span>A/C: {maskAccountNumber(account.accountNumber)}</span>
            </div>
          </div>

          <div className="md:text-right pt-4 md:pt-0 border-t md:border-t-0 border-[#F8F6F0]/15">
            <p className="text-xs font-medium text-[#F8F6F0]/70">
              Available Balance
            </p>
            <p className="text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#C5A15A] mt-1">
              {formatINR(account.balance)}
            </p>
            <p className="text-xs text-[#F8F6F0]/60 mt-1 tabular-nums">
              Daily ATM Limit: {formatINR(account.dailyWithdrawalLimit)}
            </p>
          </div>
        </div>
      </div>

      {/* ATM Action Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base sm:text-lg font-bold text-[#172B45]">
            Select an ATM Service
          </h3>
          <span className="text-xs text-[#172B45]/60">
            Session Active · Zero Fee
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICE_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <motion.button
                key={tile.screen}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.15 }}
                onClick={() => onSelectScreen(tile.screen)}
                className="text-left bg-white rounded-2xl p-6 border border-[#172B45]/10 hover:border-[#C5A15A] shadow-sm transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F8F6F0] border border-[#C5A15A]/40 flex items-center justify-center mb-4 group-hover:bg-[#172B45] transition-colors">
                  <Icon className="w-5 h-5 text-[#172B45] group-hover:text-[#C5A15A] transition-colors" />
                </div>
                <p className="text-base font-bold text-[#172B45]">
                  {tile.title}
                </p>
                <p className="text-xs sm:text-sm text-[#172B45]/65 mt-1 leading-relaxed">
                  {tile.subtitle}
                </p>
              </motion.button>
            );
          })}

          {/* Logout Tile */}
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
            transition={{ duration: 0.15 }}
            onClick={onLogout}
            className="text-left bg-white rounded-2xl p-6 border border-[#172B45]/10 hover:border-red-300 hover:bg-red-50/40 shadow-sm transition-colors cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
          >
            <div className="w-11 h-11 rounded-xl bg-[#F8F6F0] border border-[#172B45]/15 flex items-center justify-center mb-4 group-hover:bg-red-100 group-hover:border-red-200 transition-colors">
              <LogOut className="w-5 h-5 text-[#172B45] group-hover:text-red-700 transition-colors" />
            </div>
            <p className="text-base font-bold text-[#172B45]">
              Logout &amp; Eject Card
            </p>
            <p className="text-xs sm:text-sm text-[#172B45]/65 mt-1 leading-relaxed">
              Safely end your ATM session and return to login
            </p>
          </motion.button>
        </div>
      </div>
    </div>
  );
};
