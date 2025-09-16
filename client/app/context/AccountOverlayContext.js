'use client';
import { createContext, useContext, useState } from 'react';

const AccountOverlayContext = createContext();

export function useAccountOverlay() {
  return useContext(AccountOverlayContext);
}

export function AccountOverlayProvider({ children }) {
  const [show, setShow] = useState(false);
  const open = () => setShow(true);
  const close = () => setShow(false);

  return (
    <AccountOverlayContext.Provider value={{ show, open, close }}>
      {children}
    </AccountOverlayContext.Provider>
  );
}
