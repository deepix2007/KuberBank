import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { NotificationMessage } from '../../types/banking';

interface NotificationBannerProps {
  notification: NotificationMessage | null;
  onDismiss: () => void;
}

export const NotificationBanner: React.FC<NotificationBannerProps> = ({
  notification,
  onDismiss,
}) => {
  return (
    <AnimatePresence mode="wait">
      {notification && (
        <motion.div
          key={notification.id}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          role={notification.kind === 'error' ? 'alert' : 'status'}
          className={`rounded-xl px-4 py-3.5 border flex items-start justify-between gap-3 shadow-sm ${
            notification.kind === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : notification.kind === 'error'
              ? 'bg-red-50 border-red-200 text-red-950'
              : 'bg-white border-[#C5A15A]/50 text-[#172B45]'
          }`}
        >
          <div className="flex items-start gap-3">
            {notification.kind === 'success' && (
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
            )}
            {notification.kind === 'error' && (
              <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
            )}
            {notification.kind === 'info' && (
              <Info className="w-5 h-5 text-[#A6833E] shrink-0 mt-0.5" />
            )}
            <div>
              <p className="text-sm font-semibold">{notification.title}</p>
              <p className="text-xs sm:text-sm opacity-85 mt-0.5">
                {notification.message}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="p-1 rounded-lg opacity-65 hover:opacity-100 hover:bg-black/5 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
