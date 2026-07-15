import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { CommandBar } from './components/layout/CommandBar';

import { TaskManager } from './components/dashboard/TaskManager';
import { CalendarWorkspace } from './components/dashboard/CalendarWorkspace';
import { LedgerCard } from './components/dashboard/LedgerCard';
import type { CashFlowData } from './components/dashboard/LedgerCard';
import { BiometricsGrid } from './components/dashboard/BiometricsGrid';
import { KnowledgeBase } from './components/dashboard/KnowledgeBase';
import type { DocumentItem } from './components/dashboard/KnowledgeBase';
import { DashboardNavbar } from './components/layout/DashboardNavbar';
import { ExecutiveDashboard } from './components/dashboard/ExecutiveDashboard';
import { ProductivityAnalytics } from './components/dashboard/ProductivityAnalytics';
import { AiChatWorkspace } from './components/dashboard/AiChatWorkspace';
import { PremiumPlanner } from './components/dashboard/PremiumPlanner';
import { GoalsWorkspace } from './components/dashboard/GoalsWorkspace';
import { HabitsTracker } from './components/dashboard/HabitsTracker';
import { FocusBlockPomodoro } from './components/dashboard/FocusBlockPomodoro';
import { Footer } from './components/landing/Footer';
import { CustomCursor } from './components/layout/CustomCursor';
import { GlobalBackground } from './components/layout/GlobalBackground';

// Landing Page imports
import { Navbar } from './components/landing/Navbar';
import { Home } from './components/landing/Home';
import { FeaturesPage } from './components/landing/FeaturesPage';
import { PricingPage } from './components/landing/PricingPage';
import { LoadingScreen } from './components/landing/LoadingScreen';


const initialDocuments: DocumentItem[] = [
  {
    id: 'doc-1',
    title: 'AI Executive Summary Q3',
    tags: ['Strategy', 'Q3', 'AI'],
    content: `# AI Executive Summary Q3\n\nThis note outlines the strategic roadmap for the AI Executive Assistant (Maven). The focus is on implementing low-latency HLS widgets and real-time ledger prediction engines.`,
    aiSummary: 'Summary of Q3 deliverables including GSAP UI physics and biometrics syncing protocols.',
    date: 'July 15, 2026'
  },
  {
    id: 'doc-2',
    title: 'Product Redesign Pitch Doc',
    tags: ['Design', 'Linear', 'Arc'],
    content: `# Product Redesign Pitch Doc\n\nThe goal is to build an experience that blends Linear, Motion, and Notion. We will use a curated HSL palette, dark colors (#09090B), and card-lift hover states.`,
    aiSummary: 'Redesign pitch detailing CSS custom shaders, radial mouse glows, and custom spring timelines.',
    date: 'July 14, 2026'
  },
  {
    id: 'doc-3',
    title: 'Vercel Architecture Specs',
    tags: ['Dev', 'Vercel', 'Next'],
    content: `# Vercel Architecture Specs\n\nDocumenting the static asset distribution models and edge function routines for the Maven dashboard APIs.`,
    aiSummary: 'Edge runtime variables and serverless cold-start reduction parameters.',
    date: 'July 10, 2026'
  }
];

const cashFlowData: CashFlowData[] = [
  { month: 'Jan', revenue: 24000, expenses: 14000 },
  { month: 'Feb', revenue: 29000, expenses: 15200 },
  { month: 'Mar', revenue: 35000, expenses: 13900 },
  { month: 'Apr', revenue: 31000, expenses: 14800 },
  { month: 'May', revenue: 42000, expenses: 12400 },
  { month: 'Jun', revenue: 48000, expenses: 12400 }
];

function MainApp() {
  const [isLoading, setIsLoading] = useState(true);

  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [isCommandBarOpen, setIsCommandBarOpen] = useState(false);
  const [aiStatus, setAiStatus] = useState<'idle' | 'thinking' | 'suggesting'>('suggesting');

  const location = useLocation();

  // Determine if active route belongs to dashboard sub-views
  const isDashboardRoute = [
    '/dashboard',
    '/focus',
    '/schedule',
    '/ledger',
    '/biometrics',
    '/knowledge',
    '/analytics',
    '/planner',
    '/ai-chat',
    '/goals',
    '/habits',
    '/focus-block'
  ].includes(location.pathname);

  // Trigger thinking animations on load
  useEffect(() => {
    setAiStatus('thinking');
    const timer = setTimeout(() => setAiStatus('suggesting'), 2500);
    return () => clearTimeout(timer);
  }, []);





  // Add notes in knowledge base
  const handleAddDocument = (title: string, content: string, tags: string[]) => {
    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      title,
      tags,
      content,
      aiSummary: 'AI is analyzing this newly created document to outline strategy and highlights...',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setDocuments((prev) => [newDoc, ...prev]);
  };

  const handleUpdateDocumentContent = (id: string, newContent: string) => {
    setDocuments((prev) => prev.map(doc => {
      if (doc.id === id) {
        const summary = newContent.length > 80 
          ? `Analysis: Contains notes on '${newContent.substring(0, 40)}...' with target outcomes.`
          : doc.aiSummary;
        return { ...doc, content: newContent, aiSummary: summary };
      }
      return doc;
    }));
  };

  // Raycast execution handler
  const handleExecuteCommand = (cmd: string) => {
    setAiStatus('thinking');
    setTimeout(() => {
      if (cmd === 'schedule') {
        console.log('AI scheduled deep work block');
      } else if (cmd === 'focus') {
        console.log('Deep work block launched');
      } else if (cmd === 'note') {
        handleAddDocument('Workspace Quick Note', '# Workspace Quick Note\n\nDetails added via Raycast Console.', ['Quick']);
      }
      setAiStatus('suggesting');
    }, 1500);
  };

  return (
    <>
      {/* Cinematic Loading Overlay */}
      {isLoading && (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      )}

      {!isLoading && (
        <div className="bg-[#09090b] text-[#f9fafb] min-h-screen w-full relative">
          <GlobalBackground />
          <CustomCursor />
          
          {/* Renders dashboard or landing canvas layout accordingly */}
          {isDashboardRoute ? (
            <div className="flex w-full min-h-screen relative">
              {/* Navigation Sidebar */}
              <Sidebar aiStatus={aiStatus} />

              {/* Dashboard Content */}
              <main className="flex-1 flex flex-col min-w-0 overflow-y-auto h-screen relative">
                <DashboardNavbar onOpenCommandBar={() => setIsCommandBarOpen(true)} />

                <div className="p-6 md:p-8 grow flex flex-col gap-6">
                  <Routes>
                    <Route path="/dashboard" element={
                      <ExecutiveDashboard onOpenCommandBar={() => setIsCommandBarOpen(true)} />
                    } />

                    <Route path="/focus" element={
                      <TaskManager />
                    } />

                    <Route path="/schedule" element={
                      <CalendarWorkspace />
                    } />

                    <Route path="/ledger" element={
                      <LedgerCard data={cashFlowData} />
                    } />

                    <Route path="/biometrics" element={
                      <BiometricsGrid />
                    } />

                    <Route path="/goals" element={
                      <GoalsWorkspace />
                    } />

                    <Route path="/habits" element={
                      <HabitsTracker />
                    } />

                    <Route path="/focus-block" element={
                      <FocusBlockPomodoro />
                    } />

                    <Route path="/analytics" element={
                      <ProductivityAnalytics />
                    } />

                    <Route path="/planner" element={
                      <PremiumPlanner />
                    } />

                    <Route path="/ai-chat" element={
                      <AiChatWorkspace />
                    } />

                    <Route path="/knowledge" element={
                      <KnowledgeBase
                        documents={documents}
                        onAddDocument={handleAddDocument}
                        onUpdateDocumentContent={handleUpdateDocumentContent}
                      />
                    } />
                  </Routes>
                </div>
              </main>

              {/* Global command bar dialog overlay */}
              <CommandBar
                isOpen={isCommandBarOpen}
                onClose={() => setIsCommandBarOpen(false)}
                onExecuteCommand={handleExecuteCommand}
              />
            </div>
          ) : (
            <div className="w-full relative flex flex-col">
              {/* Header glass floating navigation pill */}
              <Navbar />

              {/* Landing Page Content */}
              <main className="w-full">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/features" element={<FeaturesPage />} />
                  <Route path="/pricing" element={<PricingPage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          )}

        </div>
      )}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <MainApp />
    </Router>
  );
}
