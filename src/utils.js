import { toast } from 'react-toastify';

export function createNotification(title, message, type = 'info') {
  const text = title ? `${title}: ${message}` : message;
  const fn = type === 'error' ? toast.error
          : type === 'success' ? toast.success
          : type === 'warning' ? toast.warn
          : toast.info;
  fn(text, { autoClose: 3000 });
}