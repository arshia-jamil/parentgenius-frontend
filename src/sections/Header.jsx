import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import logo from '../assets/logo.svg';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const appContext = useApp() || {};
  const user = appContext.user;
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const displayName =
    user?.name ||
    user?.displayName ||
    user?.username ||
    (user?.email ? user.email.split('@')[0] : 'User');
  const userInitial = displayName.charAt(0).toUpperCase();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Courses', path: '/courses' },
    { name: 'Resources', path: '/resources' },
    { name: 'Therapy', path: '/therapy' },
    { name: 'Community', path: '/community' },
    { name: 'Challenges', path: '/challenges' },
  ];

  const goTo = (path) => {
    navigate(path);
    setMobileOpen(false);
    setShowDropdown(false);
  };

  return (
    <header className="sticky top-0 z-[1000] w-full border-b border-[#F0F0F0] bg-white">
      <div className="flex h-[76px] w-full items-center justify-between px-4 sm:px-6 lg:px-[60px]">
        {/* Logo */}
        <button
          type="button"
          onClick={() => goTo('/')}
          className="shrink-0 border-0 bg-transparent p-0"
          aria-label="ParentGenius home"
        >
          <img src={logo} alt="ParentGenius" className="block h-7 w-auto sm:h-8" />
        </button>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-8">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => goTo(item.path)}
                className={`whitespace-nowrap border-0 bg-transparent p-0 text-sm transition-colors ${
                  isActive
                    ? 'font-bold text-[#3B71F7]'
                    : 'font-medium text-[#64748B] hover:text-[#3B71F7]'
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Desktop profile */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#52C41A]">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowDropdown((v) => !v)}
              className="flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0"
              aria-expanded={showDropdown}
            >
              <div className="flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#E2E8F0] text-sm font-bold text-[#1E2330]">
                {userInitial}
              </div>
              <span className="flex max-w-[160px] items-center gap-1 truncate text-sm font-bold text-[#1E2330]">
                {displayName} <span className="text-[9px]">▼</span>
              </span>
            </button>

            {showDropdown && (
              <div className="absolute right-0 top-[50px] z-[9999] w-[280px] max-w-[calc(100vw-32px)] overflow-hidden rounded-[20px] border border-[#F0F0F0] bg-white py-4 shadow-[0_10px_30px_rgba(0,0,0,0.15)]">
                <div className="flex items-center gap-3.5 border-b border-[#F0F0F0] px-5 pb-3.5">
                  <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#E2E8F0] text-base font-bold text-[#1E2330]">
                    {userInitial}
                  </div>
                  <div className="min-w-0 overflow-hidden">
                    <div className="truncate text-[15px] font-bold text-[#1E2330]">{displayName}</div>
                    <div className="truncate text-xs text-[#64748B]">{user?.email || 'user@gmail.com'}</div>
                  </div>
                </div>

                <button type="button" onClick={() => goTo('/profile')} className="flex w-full items-center justify-between border-0 bg-transparent px-5 py-3.5 text-left text-sm font-semibold text-[#1E2330] hover:bg-slate-50">
                  <span className="flex items-center gap-3">
                    <span>👤</span> Edit Profile
                  </span>
                  <span className="text-base text-[#64748B]">›</span>
                </button>

                <button type="button" onClick={() => goTo('/subscription')} className="flex w-full items-center justify-between border-b border-[#F0F0F0] bg-transparent px-5 py-3.5 text-left text-sm font-semibold text-[#1E2330] hover:bg-slate-50">
                  <span className="flex items-center gap-3">
                    <span>★</span> Subscription
                  </span>
                  <span className="text-base text-[#64748B]">›</span>
                </button>

                <button type="button" onClick={() => goTo('/login')} className="flex w-full items-center gap-3 border-0 bg-transparent px-5 py-3.5 text-left text-sm font-semibold text-red-500 hover:bg-red-50">
                  <span>↪</span> Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile navigation */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 shadow-sm md:hidden">
          <nav className="flex flex-col">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => goTo(item.path)}
                  className={`w-full rounded-lg px-3 py-3 text-left text-sm ${
                    isActive
                      ? 'bg-blue-50 font-bold text-[#3B71F7]'
                      : 'font-medium text-[#64748B] hover:bg-slate-50'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </nav>

          <div className="mt-3 flex items-center gap-3 border-t border-slate-100 pt-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E2E8F0] text-sm font-bold text-[#1E2330]">
              {userInitial}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-[#1E2330]">{displayName}</p>
              <p className="truncate text-xs text-[#64748B]">{user?.email || 'user@gmail.com'}</p>
            </div>
            <button type="button" onClick={() => goTo('/profile')} className="rounded-lg px-3 py-2 text-sm font-semibold text-[#3B71F7]">
              Profile
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
