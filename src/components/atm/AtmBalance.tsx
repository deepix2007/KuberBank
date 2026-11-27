import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  FileText,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { ATMScreen, BankAccount } from '../../types/banking';
import {
  formatDateTime,
  formatINR,
  maskAccountNumber,
  maskCardNumber,
} from '../../data/demoAccounts';

interface AtmBalanceProps {
  account: BankAccount;
  onNavigate: (screen: Exclude<ATMScreen, 'login' | 'dashboard'>) => void;
  onBack: () => void;
}

export const AtmBalance: React.FC<AtmBalanceProps> = ({
  account,
  onNavigate,
  onBack,
}) => {
  const { date, time } = formatDateTime(new Date().toISOString());

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#172B45]/15 text-sm font-semibold text-[#172B45] hover:border-[#C5A15A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#C5A15A]" />
          <span>Back to Menu</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#172B45]/15 text-xs font-semibold text-[#172B45] hover:border-[#C5A15A] transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4 text-[#C5A15A]" />
          <span>Print Balance Slip</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#172B45]/10 shadow-sm space-y-6">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#172B45]/10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A6833E]">
              BALANCE ENQUIRY
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#172B45] mt-1">
              Account Balance Summary
            </h2>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-medium text-[#172B45]/70">
            <ShieldCheck className="w-4 h-4 text-[#C5A15A]" />
            <span>Verified Ledger</span>
          </div>
        </div>

        {/* Highlight Balance Box */}
        <div className="rounded-2xl bg-[#172B45] text-[#F8F6F0] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs text-[#F8F6F0]/70">
              Available Balance (Clear Funds)
            </p>
            <p className="text-3xl sm:text-4xl font-bold font-mono tabular-nums text-[#C5A15A] mt-1">
              {formatINR(account.balance)}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-xs text-[#F8F6F0]/70">Ledger Balance</p>
            <p className="text-lg font-mono tabular-nums font-semibold text-[#F8F6F0] mt-0.5">
              {formatINR(account.balance)}
            </p>
          </div>
        </div>

        {/* Account Metadata Grid */}
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
          <div className="rounded-xl bg-[#F8F6F0] p-4 border border-[#172B45]/10">
            <dt className="text-xs text-[#172B45]/60">Account Holder</dt>
            <dd className="font-semibold text-[#172B45] mt-1">
              {account.holderName}
            </dd>
          </div>

          <div className="rounded-xl bg-[#F8F6F0] p-4 border border-[#172B45]/10">
            <dt className="text-xs text-[#172B45]/60">Account Type</dt>
            <dd className="font-semibold text-[#172B45] mt-1">
              {account.accountType}
            </dd>
          </div>

          <div className="rounded-xl bg-[#F8F6F0] p-4 border border-[#172B45]/10">
            <dt className="text-xs text-[#172B45]/60">Account Number</dt>
            <dd className="font-mono tabular-nums font-semibold text-[#172B45] mt-1">
              {maskAccountNumber(account.accountNumber)}
            </dd>
          </div>

          <div className="rounded-xl bg-[#F8F6F0] p-4 border border-[#172B45]/10">
            <dt className="text-xs text-[#172B45]/60">Linked Debit Card</dt>
            <dd className="font-mono tabular-nums font-semibold text-[#172B45] mt-1">
              {maskCardNumber(account.cardNumber)}
            </dd>
          </div>

          <div className="rounded-xl bg-[#F8F6F0] p-4 border border-[#172B45]/10">
            <dt className="text-xs text-[#172B45]/60">Home Branch &amp; IFSC</dt>
            <dd className="font-medium text-[#172B45] mt-1">
              {account.branchName} ·{' '}
              <span className="font-mono">{account.ifscCode}</span>
            </dd>
          </div>

          <div className="rounded-xl bg-[#F8F6F0] p-4 border border-[#172B45]/10">
            <dt className="text-xs text-[#172B45]/60">Enquiry Timestamp</dt>
            <dd className="font-mono tabular-nums font-medium text-[#172B45] mt-1">
              {date} · {time}
            </dd>
          </div>
        </dl>

        {/* Quick Next Actions */}
        <div className="pt-4 border-t border-[#172B45]/10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('withdraw')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#172B45] text-[#F8F6F0] text-sm font-semibold hover:bg-[#223B5C] transition-colors cursor-pointer"
          >
            <ArrowUpRight className="w-4 h-4 text-[#C5A15A]" />
            <span>Withdraw Cash</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('statement')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#172B45]/15 text-sm font-semibold text-[#172B45] hover:border-[#C5A15A] transition-colors cursor-pointer"
          >
            <FileText className="w-4 h-4 text-[#C5A15A]" />
            <span>View Mini Statement</span>
          </button>
        </div>
      </div>
    </div>
  );
};
