import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  CalendarCheck, 
  CalendarOff, 
  CreditCard, 
  Settings as SettingsIcon, 
  ChevronLeft, 
  ChevronRight,
  X
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (val: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (val: boolean) => void;
}

export function Sidebar({ isCollapsed, setIsCollapsed, isMobileOpen, setIsMobileOpen }: SidebarProps) {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Employees', path: '/employee', icon: Users },
    { name: 'Attendance', path: '/attendance', icon: CalendarCheck },
    { name: 'Leaves', path: '/leave', icon: CalendarOff },
    { name: 'Payroll', path: '/payroll', icon: CreditCard },
    { name: 'Settings', path: '/settings', icon: SettingsIcon },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white text-slate-800 border-r border-slate-100 dark:bg-slate-950 dark:text-slate-100 dark:border-slate-900">
      {/* Header / Brand Logo */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-900 h-16 shrink-0">
        <Link 
          to="/" 
          onClick={() => setIsMobileOpen(false)}
          className="flex items-center space-x-2.5 font-bold tracking-tight hover:opacity-90 transition-opacity"
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-650 shadow-md shadow-indigo-650/20 text-white shrink-0">
            <span className="text-base font-extrabold">L</span>
          </div>
          {(!isCollapsed || isMobileOpen) && (
            <span className="text-lg font-bold text-slate-900 dark:text-white leading-none">
              LOCK-IN<span className="text-indigo-650 dark:text-indigo-400"> HRIS</span>
            </span>
          )}
        </Link>
        {isMobileOpen && (
          <button 
            onClick={() => setIsMobileOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-6 space-y-1.5 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.path === '/' 
            ? location.pathname === '/' 
            : location.pathname.startsWith(item.path);

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMobileOpen(false)}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10'
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Icon size={18} className="shrink-0" />
              {(!isCollapsed || isMobileOpen) && (
                <span className="truncate">{item.name}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / Collapse Button for Desktop */}
      {!isMobileOpen && (
        <div className="p-3 border-t border-slate-100 dark:border-slate-900 hidden md:block shrink-0">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex items-center justify-center w-full py-2.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-900"
          >
            {isCollapsed ? <ChevronRight size={18} /> : (
              <div className="flex items-center space-x-2">
                <ChevronLeft size={18} />
                <span className="text-xs font-semibold uppercase tracking-wider">Collapse Menu</span>
              </div>
            )}
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar Layout */}
      <aside 
        className={`hidden md:block fixed inset-y-0 left-0 z-20 h-full border-r border-slate-200/80 bg-white dark:border-slate-900/50 dark:bg-slate-950 transition-all duration-300 ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Slide Pane */}
      <div 
        className={`md:hidden fixed inset-0 z-40 transition-opacity duration-300 ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Mobile Backdrop */}
        <div 
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
        
        {/* Mobile Sidebar Content Drawer */}
        <aside 
          className={`absolute inset-y-0 left-0 w-64 bg-white dark:bg-slate-950 shadow-2xl transition-transform duration-300 ease-out transform ${
            isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {sidebarContent}
        </aside>
      </div>
    </>
  );
}
