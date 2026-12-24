import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/src/hooks/useAuth';
import { useTheme } from '@/src/hooks/useTheme';
import { useHistory } from '@/src/hooks/useHistory';
import { ViewState, AnalysisResult } from '@/src/types';

// Feature Components
import { LandingPage } from '@/src/features/auth';
import { DashboardView } from '@/src/features/dashboard';
import { ResumeBuilder } from '@/src/features/builder';
import { JobPortal } from '@/src/features/jobs';
import { CompanyCenter } from '@/src/features/companies';
import { AnalyzerView } from '@/src/features/analyzer';
import { HistoryView } from '@/src/features/history';
import { MarketFitView } from '@/src/features/market-fit';

// Layouts & UI
import { DashboardLayout } from '@/src/layouts/DashboardLayout';
import { SectionHeading } from '@/src/components/ui';
import { Building2 } from 'lucide-react';

export default function App() {
  const { currentUser, handleSignIn, handleSignUp, handleSignOut } = useAuth();
  const { darkMode, setDarkMode } = useTheme();
  const { history, addToHistory, deleteFromHistory } = useHistory();
  
  const [view, setView] = useState<ViewState>('dashboard');
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);
  const [selectedResult, setSelectedResult] = useState<AnalysisResult | null>(null);

  // Auto-hide notifications
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleAnalysisSuccess = (result: AnalysisResult) => {
    addToHistory(result);
    setSelectedResult(result);
    setNotification("Neural Audit Complete");
  };

  if (!currentUser) {
    return (
      <LandingPage 
        onSignIn={handleSignIn} 
        onSignUp={handleSignUp} 
        notification={notification}
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
      />
    );
  }

  const renderContent = () => {
    switch (view) {
      case 'dashboard':
        return (
          <DashboardView 
            onNavigate={setView}
            auditCount={history.length}
            savedCount={0}
            onAuditPreview={() => setView('history')}
            darkMode={darkMode}
          />
        );
      case 'analyzer':
        return (
          <AnalyzerView 
            onAnalysisSuccess={handleAnalysisSuccess}
            darkMode={darkMode}
            initialResult={selectedResult}
          />
        );
      case 'builder':
        return <ResumeBuilder onBack={() => setView('dashboard')} />;
      case 'jobs':
        return <JobPortal />;
      case 'companies':
        return (
          <div className="p-12 max-w-7xl mx-auto space-y-12">
            <SectionHeading title="Company Intelligence" badge="Corporate Nodes" icon={Building2} />
            <CompanyCenter />
          </div>
        );
      case 'history':
        return (
          <HistoryView 
            history={history}
            setResult={(res) => { setSelectedResult(res); setView('analyzer'); }}
            setView={setView}
            deleteFromHistory={deleteFromHistory}
          />
        );
      case 'market-fit':
        return (
          <MarketFitView 
            result={selectedResult || history[0] || null} 
            onNavigateToAnalyzer={() => setView('analyzer')} 
            darkMode={darkMode}
          />
        );
      default:
        return <DashboardView onNavigate={setView} auditCount={history.length} savedCount={0} onAuditPreview={() => setView('history')} darkMode={darkMode} />;
    }
  };

  return (
    <DashboardLayout
      view={view}
      setView={setView}
      isNavOpen={isNavOpen}
      setIsNavOpen={setIsNavOpen}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      currentUser={currentUser}
      handleSignOut={handleSignOut}
      notification={notification}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </DashboardLayout>
  );
}
