import React, { useState } from 'react';
import {
  Home,
  BookOpen,
  ClipboardCheck,
  BarChart3,
  User,
  Lock,
  PanelLeftClose,
  PanelLeftOpen,
  GraduationCap,
} from 'lucide-react';
import { AppProvider } from './context/AppContext';
import { ActiveTestConfig, NavTab, SubjectId } from './types';
import { HomeView } from './components/HomeView';
import { SubjectsView } from './components/SubjectsView';
import { TestGeneratorView } from './components/TestGeneratorView';
import { AnalyticsView } from './components/AnalyticsView';
import { ProfileView } from './components/ProfileView';
import { OMRQuizRunner } from './components/OMRQuizRunner';
import { AdminPanelModal } from './components/AdminPanelModal';
import { OfflineBanner } from './components/OfflineBanner';
import { PWAInstallBanner } from './components/PWAInstallBanner';
import { Toast } from './components/Toast';

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'હોમ', icon: Home },
  { id: 'subjects', label: 'વિષયો', icon: BookOpen },
  { id: 'test', label: 'ટેસ્ટ', icon: ClipboardCheck },
  { id: 'analytics', label: 'એનાલિટિક્સ', icon: BarChart3 },
  { id: 'profile', label: 'પ્રોફાઇલ', icon: User },
];

const AppShell: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>('maths');
  const [activeTest, setActiveTest] = useState<ActiveTestConfig | null>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleOpenSubject = (subjectId: SubjectId) => {
    setSelectedSubject(subjectId);
    setActiveTest(null);
    setActiveTab('subjects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTab = (tab: NavTab) => {
    setActiveTest(null);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTest = (config: ActiveTestConfig) => {
    setActiveTest(config);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col lg:flex-row">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`no-print hidden lg:flex flex-col sticky top-0 h-screen bg-white border-r border-slate-200 transition-all duration-200 shrink-0 ${
          sidebarCollapsed ? 'w-20' : 'w-68'
        }`}
      >
        {/* Sidebar Brand */}
        <div className="h-16 px-4 border-b border-slate-200 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-[#0F172A] truncate leading-tight">
                  મિશન SSC 2027
                </p>
                <p className="text-[11px] text-[#64748B] truncate leading-tight mt-0.5">
                  સરકારી માધ્યમિક શાળા, ભગવાનપરા
                </p>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => setSidebarCollapsed((c) => !c)}
            aria-label={sidebarCollapsed ? 'સાઇડબાર ખોલો' : 'સાઇડબાર સંકોચો'}
            className="min-h-[36px] min-w-[36px] rounded-lg text-slate-500 hover:bg-slate-100 flex items-center justify-center cursor-pointer shrink-0"
          >
            {sidebarCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Sidebar Navigation Links */}
        <nav className="flex-1 p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id && !activeTest;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                title={sidebarCollapsed ? item.label : undefined}
                className={`w-full min-h-[46px] rounded-xl px-3 flex items-center gap-3 text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                    : 'text-[#475569] hover:bg-slate-50 hover:text-[#0F172A]'
                } ${sidebarCollapsed ? 'justify-center' : ''}`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer: PWA Install + Teacher Admin */}
        <div className="p-3 border-t border-slate-200 space-y-2">
          {!sidebarCollapsed && <PWAInstallBanner compact />}
          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            title="શિક્ષક એડમિન પેનલ"
            className={`w-full min-h-[42px] rounded-xl px-3 text-xs font-semibold text-[#475569] hover:bg-slate-100 hover:text-[#0F172A] flex items-center gap-2.5 transition-colors cursor-pointer ${
              sidebarCollapsed ? 'justify-center' : ''
            }`}
          >
            <Lock className="w-4 h-4 shrink-0" />
            {!sidebarCollapsed && <span className="truncate">શિક્ષક એડમિન</span>}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <OfflineBanner />

        {/* Sticky Top Header */}
        <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="lg:hidden w-9 h-9 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg font-extrabold text-[#0F172A] truncate leading-tight">
                  મિશન SSC 2027
                </h1>
                <p className="text-[11px] sm:text-xs text-[#64748B] truncate leading-tight">
                  સરકારી માધ્યમિક શાળા, ભગવાનપરા
                </p>
              </div>
            </div>

            {/* Discreet Teacher Admin Lock Icon */}
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              aria-label="શિક્ષક એડમિન પેનલ"
              title="શિક્ષક એડમિન પેનલ"
              className="min-h-[44px] min-w-[44px] rounded-xl text-[#475569] hover:text-[#1D4ED8] hover:bg-[#EFF6FF] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <Lock className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Scrollable Content Canvas */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-7 pb-24 lg:pb-10">
          {activeTest ? (
            <OMRQuizRunner
              config={activeTest}
              onExit={() => setActiveTest(null)}
            />
          ) : (
            <>
              {activeTab === 'home' && (
                <HomeView
                  onOpenSubject={handleOpenSubject}
                  onNavigateTab={handleNavigateTab}
                />
              )}
              {activeTab === 'subjects' && (
                <SubjectsView
                  selectedSubject={selectedSubject}
                  onSelectSubject={setSelectedSubject}
                  onStartTest={handleStartTest}
                />
              )}
              {activeTab === 'test' && (
                <TestGeneratorView onStartTest={handleStartTest} />
              )}
              {activeTab === 'analytics' && (
                <AnalyticsView
                  onStartTest={handleStartTest}
                  onNavigateTab={handleNavigateTab}
                />
              )}
              {activeTab === 'profile' && (
                <ProfileView onOpenAdmin={() => setAdminOpen(true)} />
              )}
            </>
          )}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar (5 Tabs) */}
      <nav
        aria-label="મુખ્ય નેવિગેશન"
        className="no-print lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 pb-safe"
      >
        <div className="grid grid-cols-5 h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id && !activeTest;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigateTab(item.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  isActive ? 'text-[#1D4ED8]' : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                <span className={`text-[10px] leading-tight ${isActive ? 'font-extrabold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Password-Protected Teacher Admin Modal */}
      {adminOpen && <AdminPanelModal onClose={() => setAdminOpen(false)} />}

      {/* In-App Toast Feedback */}
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
