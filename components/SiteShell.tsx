'use client';

import { createContext, useContext, useState } from 'react';
import ActionModal from './ActionModal';
import Footer from './Footer';
import Navbar from './Navbar';

export type ModalIntent = 'install' | 'upgrade';

interface SiteModalContextValue {
  openInstallModal: () => void;
  openUpgradeModal: (planName?: string) => void;
}

const SiteModalContext = createContext<SiteModalContextValue>({
  openInstallModal: () => {},
  openUpgradeModal: () => {},
});

export function useSiteModal() {
  return useContext(SiteModalContext);
}

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    intent: ModalIntent;
    planName?: string;
  }>({
    isOpen: false,
    intent: 'install',
  });

  const openInstallModal = () => {
    setModalState({ isOpen: true, intent: 'install' });
  };

  const openUpgradeModal = (planName?: string) => {
    setModalState({ isOpen: true, intent: 'upgrade', planName });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <SiteModalContext.Provider value={{ openInstallModal, openUpgradeModal }}>
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <ActionModal
        isOpen={modalState.isOpen}
        intent={modalState.intent}
        planName={modalState.planName}
        onClose={handleCloseModal}
      />
    </SiteModalContext.Provider>
  );
}
