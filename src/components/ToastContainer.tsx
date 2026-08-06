import React, { useState, useEffect } from 'react';
import { subscribeToast, ToastMessage } from '../utils/toast';
import { CheckCircle2, AlertCircle, Info, XCircle } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeToast((toast) => {
      setToasts((prev) => [...prev, toast]);
      setTimeout(() => {
        setToasts((prev) => prev.filter(t => t.id !== toast.id));
      }, 5000);
    });
    return unsubscribe;
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id} className={`flex items-center gap-3 px-4 py-3 rounded shadow-lg border bg-white pointer-events-auto transition-all ${
          t.type === 'error' ? 'border-red-500' :
          t.type === 'warning' ? 'border-amber-500' :
          t.type === 'success' ? 'border-emerald-500' : 'border-blue-500'
        }`}>
          {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
          {t.type === 'error' && <XCircle className="w-5 h-5 text-red-500" />}
          {t.type === 'warning' && <AlertCircle className="w-5 h-5 text-amber-500" />}
          {t.type === 'info' && <Info className="w-5 h-5 text-blue-500" />}
          <span className="text-sm font-bold text-slate-700">{t.message}</span>
        </div>
      ))}
    </div>
  );
};
