'use client';

import { useState } from 'react';
import ActionModal from './ActionModal';
import AudienceTabs from './AudienceTabs';
import CtaAndFooter from './CtaAndFooter';
import FeaturesAndSteps from './FeaturesAndSteps';
import HeroAndPreview from './HeroAndPreview';
import Navbar, { ModalIntent } from './Navbar';
import PricingAndFaq from './PricingAndFaq';
import TrustAndComparison from './TrustAndComparison';

export default function MegaleadLanding() {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    intent: ModalIntent;
    planName?: string;
  }>({
    isOpen: false,
    intent: 'install',
  });

  const handleOpenModal = (intent: ModalIntent, planName?: string) => {
    setModalState({ isOpen: true, intent, planName });
  };

  const handleCloseModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Navbar onOpenInstallModal={() => handleOpenModal('install')} />
      <main>
        <HeroAndPreview onOpenInstallModal={() => handleOpenModal('install')} />
        <TrustAndComparison />
        <FeaturesAndSteps />
        <AudienceTabs />
        <PricingAndFaq onOpenModal={handleOpenModal} />
      </main>
      <CtaAndFooter onOpenModal={handleOpenModal} />
      <ActionModal
        isOpen={modalState.isOpen}
        intent={modalState.intent}
        planName={modalState.planName}
        onClose={handleCloseModal}
      />
    </div>
  );
}
