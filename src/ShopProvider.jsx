import { createContext, useContext, useEffect, useState } from 'react';
import { db } from './firebaseConfig';
import { doc, onSnapshot } from 'firebase/firestore';

const ShopCtx = createContext({ isOpen: true, loading: true });
export const useShop = () => useContext(ShopCtx);

export function ShopProvider({ children }) {
  const [isOpen, setIsOpen] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ref = doc(db, 'config', 'shop');
    return onSnapshot(ref, snap => {
      setIsOpen(snap.exists() ? !!snap.data().isOpen : true);
      setLoading(false);
    });
  }, []);

  return <ShopCtx.Provider value={{ isOpen, loading }}>{children}</ShopCtx.Provider>;
}
