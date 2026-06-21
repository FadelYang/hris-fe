import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { logout } from '../../features/auth/authSlice';
import { Bell, Search, Menu, User, LogOut, Moon, Sun, Settings as SettingsIcon } from 'lucide-react';
import { Breadcrumb } from './Breadcrumb';

interface NavbarProps {
  setIsMobileOpen: (open: boolean) => void;
}

export function Navbar({ setIsMobileOpen }: NavbarProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const user = useAppSelector((state) => state.auth.user);

  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  const notifications = [
    { id: 1, title: 'New Leave Request', text: 'David Kim applied for Sick Leave.', time: '10 mins ago' },
    { id: 2, title: 'Attendance Warning', text: 'John Miller clocked in late today.', time: '1 hr ago' },
    { id: 3, title: 'System Notice', text: 'Monthly payroll generation is pending verification.', time: '1 day ago' },
  ];

  // Helper values
  const name = user?.name || 'Admin Demo';
  const role = user?.role || 'Super HR Administrator';
  const initials = name.split(' ').map(n => n[0]).join('').slice(0, 2);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between w-full h-16 px-4 md:px-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
      {/* Left side: Hamburger menu + Breadcrumbs */}
      <div className="flex items-center space-x-3.5">
        <button
          onClick={() => setIsMobileOpen(true)}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 md:hidden transition-colors"
          aria-label="Open sidebar"
        >
          <Menu size={20} />
        </button>
        <div className="hidden sm:block">
          <Breadcrumb />
        </div>
      </div>

      {/* Right side: Search, Theme, Notifications, User */}
      <div className="flex items-center space-x-2 md:space-x-3">
        {/* Search Input Widget (Desktop) */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search dashboard..."
            className="w-56 h-9 pl-9 pr-4 rounded-lg text-xs bg-slate-100 border-0 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none dark:bg-slate-850 dark:text-slate-200 transition-all duration-150"
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          aria-label="Toggle theme"
        >
          {isDarkMode ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        {/* Notifications Icon with Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileDropdown(false);
            }}
            className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
            aria-label="View notifications"
          >
            <Bell size={19} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-slate-900" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2.5 w-80 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-3 duration-150">
              <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">Notifications</span>
                <span className="text-[10px] bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-400 px-2 py-0.5 rounded-full font-semibold">3 New</span>
              </div>
              <div className="max-h-72 overflow-y-auto">
                {notifications.map((notif) => (
                  <div key={notif.id} className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-900 border-b border-slate-50 dark:border-slate-900 last:border-b-0 cursor-pointer">
                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{notif.title}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{notif.text}</p>
                    <p className="text-[10px] text-slate-450 dark:text-slate-500 mt-1">{notif.time}</p>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 text-center">
                <button className="text-xs font-semibold text-indigo-650 hover:underline dark:text-indigo-400">
                  Mark all as read
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar Widget */}
        <div className="relative">
          <button
            onClick={() => {
              setShowProfileDropdown(!showProfileDropdown);
              setShowNotifications(false);
            }}
            className="flex items-center space-x-2.5 p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-750 flex items-center justify-center font-bold text-sm select-none border border-indigo-200/50 dark:bg-indigo-950 dark:text-indigo-300 dark:border-indigo-900/30">
              {initials}
            </div>
            <div className="hidden lg:block text-left select-none">
              <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-tight">{name}</p>
              <p className="text-[10px] text-slate-450 dark:text-slate-400">{role}</p>
            </div>
          </button>

          {showProfileDropdown && (
            <div className="absolute right-0 mt-2.5 w-52 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-3 duration-150">
              <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">{name}</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">{user?.email || 'admin@lockin.com'}</p>
              </div>
              <button className="flex items-center space-x-2.5 w-full px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900 transition-colors">
                <User size={14} />
                <span>My Profile</span>
              </button>
              <button className="flex items-center space-x-2.5 w-full px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900 transition-colors">
                <SettingsIcon size={14} />
                <span>Account Settings</span>
              </button>
              <div className="border-t border-slate-100 dark:border-slate-800 my-1.5" />
              <button 
                onClick={handleLogout}
                className="flex items-center space-x-2.5 w-full px-4 py-2 text-xs text-red-650 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/20 transition-colors"
              >
                <LogOut size={14} />
                <span>Sign Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
