import { useEffect, useRef, useState } from 'react';
import { CalendarDays, ChevronDown, LogOut } from 'lucide-react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { getApiErrorMessage } from '../../services/api.js';
import { getUserInitials } from '../../utils/taskConstants.js';
import { BrandLogo } from '../common/BrandLogo.jsx';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await logout();
      toast.success('Signed out');
      navigate('/login', { replace: true });
    } catch (error) {
      toast.error(getApiErrorMessage(error, 'Failed to sign out.'));
      setIsLoggingOut(false);
    }
  };

  const initials = getUserInitials(user?.name);

  return (
    <header className="sticky top-0 z-30 border-b border-[#E4E7EC] bg-white/95 shadow-[0_2px_14px_#22225405] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-5">
          <BrandLogo />
          <span className="hidden items-center gap-2 border-l border-slate-200 pl-5 text-sm font-medium text-slate-600 md:flex">
            <CalendarDays size={16} className="text-indigo-500" aria-hidden="true" />
            {new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date())}
          </span>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            aria-label="Account menu"
            className="flex items-center gap-2.5 rounded-full border border-slate-200/80 bg-white pl-1.5 pr-3 py-1.5 text-sm font-medium text-[#101828] transition-all duration-150 hover:border-[#E4E7EC] hover:bg-[#F7F8FC]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-800">
              {initials}
            </span>
            <span className="hidden max-w-[160px] truncate font-medium text-[#101828] sm:inline">
              {user?.name}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-[#667085] transition-transform duration-150 ${
                menuOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="tv-dropdown-enter absolute right-0 mt-2 w-60 rounded-2xl border border-[#E4E7EC] bg-white p-1.5 shadow-tv-elevated"
            >
              <div className="flex items-center gap-2.5 border-b border-[#F2F4F7] px-3 py-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] text-xs font-bold text-[#4338CA] ring-1 ring-indigo-200/80">
                  {initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#101828]">{user?.name}</p>
                  <p className="truncate text-xs text-[#667085]">{user?.email}</p>
                </div>
              </div>
              <button
                type="button"
                role="menuitem"
                disabled={isLoggingOut}
                onClick={handleLogout}
                className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-[#DC2626] transition-colors hover:bg-rose-50 disabled:opacity-50"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>{isLoggingOut ? 'Signing out...' : 'Sign out'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
