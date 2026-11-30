import {
  AlertTriangle,
  BookOpen,
  ClipboardCheck,
  Home,
  MessageSquare,
  Mic,
  Shield,
  X,
} from 'lucide-react';
import type { NavTab } from '../types/safety';

interface SidebarProps {
  activeTab: NavTab;
  onTabChange: (tab: NavTab) => void;
  onOpenEmergency: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  activeTab,
  onTabChange,
  onOpenEmergency,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const navItems: {
    id: NavTab;
    label: string;
    icon: typeof Home;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'assistant', label: 'Ask Assistant', icon: MessageSquare },
    { id: 'daily-safety', label: 'Daily Safety', icon: ClipboardCheck },
    { id: 'library', label: 'Safety Library', icon: BookOpen },
  ];

  const handleNav = (tab: NavTab) => {
    onTabChange(tab);
    onCloseMobile();
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Main navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col justify-between overflow-hidden border-r border-slate-200/80 bg-white transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                <Shield className="h-5 w-5" aria-hidden="true" />
                <Mic className="absolute h-2.5 w-2.5 text-white" aria-hidden="true" />
              </div>
              <div>
                <div className="text-base font-bold tracking-tight text-slate-900">
                  Suraksha <span className="text-blue-600">Vaani</span>
                </div>
                <div className="text-[11px] font-medium text-slate-500">
                  Voice Safety Assistant
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close menu"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="mt-7 space-y-1" aria-label="Sidebar links">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${isActive ? 'text-white' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* Emergency Nav Item */}
            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onOpenEmergency();
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
            >
              <AlertTriangle className="h-4 w-4 text-red-500" aria-hidden="true" />
              <span>Emergency</span>
            </button>
          </nav>
        </div>

        {/* Bottom Demo Info Card */}
        <div className="p-4">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-b from-blue-50/90 to-slate-50 p-4 text-center">
            <p className="text-sm font-bold text-slate-900">
              Voice Safety for Every Worker
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              DEMO ONLY — Uses sample machine documents, not factory SOPs.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
