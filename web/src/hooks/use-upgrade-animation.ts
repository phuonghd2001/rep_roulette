import { useState } from 'react';

// Hook để control phase
type UpgradePhase = 'idle' | 'charging' | 'success' | 'fail';
export function useUpgradeAnimation() {
  const [phase, setPhase] = useState<UpgradePhase>('idle');

  const startUpgrade = async (isSuccess: boolean) => {
    // Phase 1: Charging ~3s
    setPhase('charging');

    await new Promise((resolve) => setTimeout(resolve, 5100));

    // Phase 2: Success or Fail
    setPhase(isSuccess ? 'success' : 'fail');

    // Reset về idle sau animation
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setPhase('idle');
  };

  return { phase, startUpgrade };
}
