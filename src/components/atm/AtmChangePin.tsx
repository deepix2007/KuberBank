import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, KeyRound, ShieldCheck } from 'lucide-react';

interface AtmChangePinProps {
  onChangePin: (
    currentPin: string,
    newPin: string,
    confirmPin: string
  ) => boolean;
  onBack: () => void;
}

export const AtmChangePin: React.FC<AtmChangePinProps> = ({
  onChangePin,
  onBack,
}) => {
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showPins, setShowPins] = useState(false);

  const handleDigitInput = (
    setter: React.Dispatch<React.SetStateAction<string>>,
    value: string
  ) => {
    setter(value.replace(/\D/g, '').slice(0, 4));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onChangePin(currentPin, newPin, confirmPin);
    if (ok) {
      setCurrentPin('');
      setNewPin('');
      setConfirmPin('');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#172B45]/15 text-sm font-semibold text-[#172B45] hover:border-[#C5A15A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#C5A15A]" />
          <span>Back to Menu</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#172B45]/10 shadow-sm max-w-2xl">
        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#172B45]/10">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#A6833E]">
              SECURITY SETTINGS
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-[#172B45] mt-1">
              Change 4-Digit ATM PIN
            </h2>
            <p className="text-xs sm:text-sm text-[#172B45]/65 mt-1">
              Your new PIN takes effect immediately for future ATM logins.
            </p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-[#F8F6F0] border border-[#C5A15A]/40 flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5 text-[#172B45]" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setShowPins((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172B45]/75 hover:text-[#172B45] cursor-pointer"
            >
              {showPins ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Hide PIN digits</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Show PIN digits</span>
                </>
              )}
            </button>
          </div>

          <div>
            <label
              htmlFor="current-pin"
              className="block text-xs font-semibold text-[#172B45] mb-1.5"
            >
              Current 4-Digit PIN
            </label>
            <input
              id="current-pin"
              type={showPins ? 'text' : 'password'}
              inputMode="numeric"
              maxLength={4}
              autoComplete="off"
              value={currentPin}
              onChange={(e) => handleDigitInput(setCurrentPin, e.target.value)}
              placeholder="••••"
              className="w-full px-4 py-3 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/40 font-mono tabular-nums text-lg tracking-[0.35em] text-[#172B45] placeholder:text-[#172B45]/35 focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="new-pin"
                className="block text-xs font-semibold text-[#172B45] mb-1.5"
              >
                New 4-Digit PIN
              </label>
              <input
                id="new-pin"
                type={showPins ? 'text' : 'password'}
                inputMode="numeric"
                maxLength={4}
                autoComplete="off"
                value={newPin}
                onChange={(e) => handleDigitInput(setNewPin, e.target.value)}
                placeholder="••••"
                className="w-full px-4 py-3 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/40 font-mono tabular-nums text-lg tracking-[0.35em] text-[#172B45] placeholder:text-[#172B45]/35 focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25"
              />
            </div>

            <div>
              <label
                htmlFor="confirm-pin"
                className="block text-xs font-semibold text-[#172B45] mb-1.5"
              >
                Confirm New PIN
              </label>
              <input
                id="confirm-pin"
                type={showPins ? 'text' : 'password'}
                inputMode="numeric"
                maxLength={4}
                autoComplete="off"
                value={confirmPin}
                onChange={(e) => handleDigitInput(setConfirmPin, e.target.value)}
                placeholder="••••"
                className="w-full px-4 py-3 rounded-xl border border-[#172B45]/20 bg-[#F8F6F0]/40 font-mono tabular-nums text-lg tracking-[0.35em] text-[#172B45] placeholder:text-[#172B45]/35 focus:outline-none focus:border-[#C5A15A] focus:ring-2 focus:ring-[#C5A15A]/25"
              />
            </div>
          </div>

          <div className="rounded-xl bg-[#F8F6F0] border border-[#172B45]/10 p-4 flex items-start gap-2.5 text-xs text-[#172B45]/75">
            <ShieldCheck className="w-4 h-4 text-[#C5A15A] shrink-0 mt-0.5" />
            <span>
              Choose a 4-digit PIN different from your current PIN and avoid
              sequential digits like 0000.
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-[#172B45] text-[#F8F6F0] text-sm sm:text-base font-semibold hover:bg-[#223B5C] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A15A]"
          >
            Update ATM PIN
          </button>
        </form>
      </div>
    </div>
  );
};
