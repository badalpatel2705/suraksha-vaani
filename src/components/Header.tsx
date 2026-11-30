import { AlertOctagon, Check, ChevronDown, Globe, LogOut, Menu, User } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LANGUAGES, UI_STRINGS } from '../data/languages';
import type { DemoWorkerAccount } from '../data/demoAuth';
import type { LanguageCode, MachineDefinition } from '../types/safety';

interface HeaderProps {
  activeMachine: MachineDefinition;
  workerAccount: DemoWorkerAccount | null;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onOpenEmergency: () => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({
  activeMachine,
  workerAccount,
  language,
  onLanguageChange,
  onOpenEmergency,
  onOpenAuth,
  onSignOut,
  onOpenMobileMenu,
}: HeaderProps) {
  const strings = UI_STRINGS[language];
  const [isLangOpen, setIsLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const activeLanguage = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLangOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-xs">
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-amber-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-900">
              DEMO ONLY
            </span>
            <span className="text-xs font-medium text-slate-600 sm:text-sm">
              Selected: <strong className="text-slate-900">{activeMachine.name}</strong>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {/* Custom Language Selector */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsLangOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={isLangOpen}
              aria-label="Select Language"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-2xs transition-colors hover:border-blue-400 hover:bg-slate-50 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 sm:text-sm"
            >
              <Globe className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <span>{activeLanguage.nativeName}</span>
              <ChevronDown
                className={`h-4 w-4 text-slate-400 transition-transform duration-150 ${
                  isLangOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {isLangOpen && (
              <div
                role="listbox"
                aria-label="Available languages"
                className="absolute right-0 mt-2 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg ring-1 ring-slate-900/5"
              >
                <div className="px-2.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Language
                </div>
                {LANGUAGES.map((lang) => {
                  const isSelected = lang.code === language;
                  const showSublabel = lang.nativeName !== lang.name;

                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        onLanguageChange(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors ${
                        isSelected
                          ? 'bg-blue-50 text-blue-700'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold">{lang.nativeName}</div>
                        {showSublabel && (
                          <div className="text-[11px] text-slate-500">{lang.name}</div>
                        )}
                      </div>
                      {isSelected && (
                        <Check className="h-4 w-4 text-blue-600" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Worker Account / Demo Access */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-2xs transition-colors hover:border-blue-400 hover:bg-slate-50"
            >
              <User className="h-4 w-4 text-blue-600" aria-hidden="true" />
              <span className="hidden md:inline">
                {workerAccount ? workerAccount.name : 'Sign In'}
              </span>
            </button>
            {workerAccount && (
              <button
                type="button"
                onClick={onSignOut}
                title="Sign out to test login & registration"
                aria-label="Sign out"
                className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-500 shadow-2xs transition-colors hover:border-slate-300 hover:text-slate-900"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Emergency Quick Button */}
          <button
            type="button"
            onClick={onOpenEmergency}
            className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-400 sm:text-sm"
          >
            <AlertOctagon className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">{strings.emergencyTitle}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
