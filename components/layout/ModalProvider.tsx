"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { SiteRequestModal } from "@/components/modal/SiteRequestModal";

interface ModalContextType {
  openSiteRequest: () => void;
}

const ModalContext = createContext<ModalContextType>({
  openSiteRequest: () => {},
});

export function useModal() {
  return useContext(ModalContext);
}

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openSiteRequest = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  return (
    <ModalContext.Provider value={{ openSiteRequest }}>
      {children}
      <SiteRequestModal isOpen={isOpen} onClose={close} />
    </ModalContext.Provider>
  );
}
