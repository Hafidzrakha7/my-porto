import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const DynamicToast: React.FC<ToastProps> = ({ message }) => {
  return (
    <div className="fixed bottom-8 inset-x-0 z-50 flex justify-center pointer-events-none px-4">
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="pointer-events-auto flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-paper/95 text-ink shadow-2xl border border-ink/15 text-xs font-mono font-medium backdrop-blur-md"
          >
            <div className="w-4 h-4 rounded-full bg-accent/20 text-accent flex items-center justify-center">
              <Check className="w-3 h-3 text-accent" />
            </div>
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
