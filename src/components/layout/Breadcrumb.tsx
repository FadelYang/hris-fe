import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export function Breadcrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  const routeNameMap: Record<string, string> = {
    employee: 'Employees',
    attendance: 'Attendance',
    leave: 'Leaves',
    payroll: 'Payroll',
    settings: 'Settings',
  };

  return (
    <nav className="flex items-center space-x-1.5 text-sm text-slate-500 dark:text-slate-400">
      <Link
        to="/"
        className="flex items-center hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
      >
        <Home size={15} className="mr-1.5" />
        <span className="hidden md:inline font-medium">Home</span>
      </Link>

      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;
        const name = routeNameMap[value.toLowerCase()] || value.charAt(0).toUpperCase() + value.slice(1);

        return (
          <div key={to} className="flex items-center space-x-1.5">
            <ChevronRight size={14} className="text-slate-400" />
            {last ? (
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {name}
              </span>
            ) : (
              <Link
                to={to}
                className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
              >
                {name}
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
