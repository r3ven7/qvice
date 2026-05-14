/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StoreProvider, useStore } from './store';
import { LandingPage } from './components/LandingPage';
import { CommandCenter } from './components/CommandCenter';

function AppContent() {
  const { view, setView } = useStore();

  if (view === 'landing') {
    return <LandingPage onEnter={() => setView('dashboard')} />;
  }

  return <CommandCenter />;
}

export default function App() {
  return (
    <StoreProvider>
      <AppContent />
    </StoreProvider>
  );
}
