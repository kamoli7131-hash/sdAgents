import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { TopNavbar } from './components/TopNavbar';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { OrdersView } from './components/OrdersView';
import { MobileAgentView } from './components/MobileAgentView';
import { MobileDriverView } from './components/MobileDriverView';
import { WarehouseView } from './components/WarehouseView';
import { SupervisorMapView } from './components/SupervisorMapView';
import { ClientsView } from './components/ClientsView';
import { PlansView } from './components/PlansView';
import { MerchandisingView } from './components/MerchandisingView';
import { CashboxView } from './components/CashboxView';
import { FinanceView } from './components/FinanceView';
import { MarkingView } from './components/MarkingView';
import { AuditView } from './components/AuditView';
import { TeamView } from './components/TeamView';
import { SettingsView } from './components/SettingsView';
import { ReportsView } from './components/ReportsView';
import { ReportBuilderView } from './components/ReportBuilderView';
import { AiInsightsView } from './components/AiInsightsView';
import { TelegramBotView } from './components/TelegramBotView';
import { KpiPlansView } from './components/KpiPlansView';
import { MarkingScannerView } from './components/MarkingScannerView';
import { CommandPalette } from './components/CommandPalette';
import { CreateOrderModal } from './components/CreateOrderModal';
import { OrderDetailModal } from './components/OrderDetailModal';
import { PickingModal } from './components/PickingModal';
import { ToastContainer } from './components/ToastContainer';
import { AiCopilotDrawer } from './components/AiCopilotDrawer';

const MainLayout: React.FC = () => {
  const { activePage } = useApp();
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = React.useState(false);
  const [isAiCopilotOpen, setIsAiCopilotOpen] = React.useState(false);

  React.useEffect(() => {
    const handleOpenCmd = () => setIsCommandPaletteOpen(true);
    const handleOpenAi = () => setIsAiCopilotOpen(true);

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+Space or Cmd+Space -> Open AI Copilot
      if ((e.ctrlKey || e.metaKey) && e.code === 'Space') {
        e.preventDefault();
        setIsAiCopilotOpen((prev) => !prev);
      }
    };

    window.addEventListener('open-command-palette', handleOpenCmd);
    window.addEventListener('open-ai-copilot', handleOpenAi);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('open-command-palette', handleOpenCmd);
      window.removeEventListener('open-ai-copilot', handleOpenAi);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#edf1f5] flex flex-col font-sans text-slate-800 antialiased selection:bg-slate-700 selection:text-white">
      {/* Top Header Navbar */}
      <TopNavbar
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenAiCopilot={() => setIsAiCopilotOpen(true)}
      />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Vertical Dark Sidebar */}
        <Sidebar />

        {/* Dynamic Center Main Content */}
        <main className="flex-1 overflow-y-auto">
          {activePage === 'dashboard' && <DashboardView />}
          {activePage === 'orders' && <OrdersView />}
          {activePage === 'mobile-agent' && <MobileAgentView />}
          {activePage === 'mobile-driver' && <MobileDriverView />}
          {activePage === 'clients' && <ClientsView />}
          {activePage === 'supervisor-map' && <SupervisorMapView />}
          {activePage === 'plans' && <PlansView />}
          {activePage === 'kpi-plans' && <KpiPlansView />}
          {activePage === 'merchandising' && <MerchandisingView />}
          {(activePage === 'warehouse' || activePage === 'products' || activePage === 'stock-movements') && <WarehouseView />}
          {activePage === 'deliveries' && <MobileDriverView />}
          {activePage === 'marking' && <MarkingView />}
          {activePage === 'marking-scanner' && <MarkingScannerView />}
          {activePage === 'cashbox' && <CashboxView />}
          {activePage === 'finance' && <FinanceView />}
          {activePage === 'team' && <TeamView />}
          {activePage === 'reports' && <ReportsView />}
          {activePage === 'report-builder' && <ReportBuilderView />}
          {activePage === 'ai-insights' && <AiInsightsView />}
          {(activePage === 'audit' || activePage === 'audit-logs') && <AuditView />}
          {activePage === 'settings' && <SettingsView />}
          {activePage === 'telegram-bot' && <TelegramBotView />}
        </main>
      </div>

      {/* Global AI Universal Copilot Brain Drawer */}
      <AiCopilotDrawer isOpen={isAiCopilotOpen} onClose={() => setIsAiCopilotOpen(false)} />

      {/* Global Command Palette (Ctrl+K) */}
      <CommandPalette isOpen={isCommandPaletteOpen} onClose={() => setIsCommandPaletteOpen(false)} />

      {/* Interactive Global Modals */}
      <CreateOrderModal />
      <OrderDetailModal />
      <PickingModal />

      {/* Global Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}

export default App;
