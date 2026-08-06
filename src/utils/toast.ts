type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  type: ToastType;
}

type ToastListener = (toast: ToastMessage) => void;

let listeners: ToastListener[] = [];

export const subscribeToast = (listener: ToastListener) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter(l => l !== listener);
  };
};

export const showToast = (message: string, type: ToastType = 'info') => {
  const toast = { id: Math.random().toString(36).substring(2, 9), message, type };
  listeners.forEach(l => l(toast));
};
