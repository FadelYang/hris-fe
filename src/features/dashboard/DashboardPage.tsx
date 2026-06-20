import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { approveLeaveRequest, rejectLeaveRequest } from '../leave/leaveSlice';
import { 
  Users, 
  CalendarCheck, 
  CalendarOff, 
  DollarSign, 
  Clock, 
  Check, 
  X,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export function DashboardPage() {
  const dispatch = useAppDispatch();
  
  // Connect to Redux state
  const employees = useAppSelector((state) => state.employees.list);
  const attendance = useAppSelector((state) => state.attendance);
  const leave = useAppSelector((state) => state.leave.requests);
  const payroll = useAppSelector((state) => state.payroll);

  // Compute stats
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter(e => e.status === 'Active').length;
  
  const pendingLeaves = leave.filter(l => l.status === 'Pending');
  const pendingLeaveCount = pendingLeaves.length;

  const currentMonthPayroll = payroll.summary.totalPaid + payroll.summary.totalPending;

  // Simple hardcoded recent activities matching our slices
  const activities = [
    { id: 1, type: 'clock-in', text: 'Sarah Connor clocked in on-time', time: '08:45 AM', color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' },
    { id: 2, type: 'leave', text: 'David Kim submitted a Sick Leave request', time: '09:05 AM', color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/20' },
    { id: 3, type: 'clock-in', text: 'John Miller clocked in late (09:15 AM)', time: '09:15 AM', color: 'text-red-500 bg-red-50 dark:bg-red-950/20' },
    { id: 4, type: 'payroll', text: 'Salary disbursed to Amanda Ross ($8,050)', time: 'Yesterday', color: 'text-indigo-500 bg-indigo-50 dark:bg-indigo-950/20' },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Dashboard</h1>
          <p className="text-sm text-slate-550 dark:text-slate-400">Welcome back, Admin. Here is today's overview of your organization.</p>
        </div>
        <div className="flex items-center space-x-3">
          <Badge variant="success" className="py-1 px-3 text-xs flex items-center gap-1.5 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            System Online
          </Badge>
        </div>
      </div>

      {/* Stats Widgets Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total Employees */}
        <Card className="hover:-translate-y-0.5 transition-transform duration-250">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Employees</CardTitle>
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
              <Users size={16} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-55">{totalEmployees}</div>
            <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">{activeEmployees} Active</span> / {totalEmployees - activeEmployees} Inactive
            </p>
          </CardContent>
        </Card>

        {/* Attendance Summary */}
        <Card className="hover:-translate-y-0.5 transition-transform duration-250">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">Today's Attendance</CardTitle>
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-655 dark:text-emerald-450">
              <CalendarCheck size={16} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-55">{attendance.summary.attendanceRate}%</div>
            <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">
              <span className="font-semibold text-indigo-650 dark:text-indigo-400">{attendance.summary.presentToday} Present</span> · {attendance.summary.lateToday} Late
            </p>
          </CardContent>
        </Card>

        {/* Leave Requests */}
        <Card className="hover:-translate-y-0.5 transition-transform duration-250">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">Pending Leaves</CardTitle>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400">
              <CalendarOff size={16} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-55">{pendingLeaveCount}</div>
            <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">
              {pendingLeaveCount > 0 ? (
                <span className="font-semibold text-amber-600 dark:text-amber-400">Needs review and approval</span>
              ) : (
                <span className="text-slate-400">All leave requests processed</span>
              )}
            </p>
          </CardContent>
        </Card>

        {/* Payroll Summary */}
        <Card className="hover:-translate-y-0.5 transition-transform duration-250">
          <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
            <CardTitle className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Payroll ({payroll.summary.disbursedMonth})</CardTitle>
            <div className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-455">
              <DollarSign size={16} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-55">${currentMonthPayroll.toLocaleString()}</div>
            <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">
              <span className="font-semibold text-emerald-600 dark:text-emerald-450">${payroll.summary.totalPaid.toLocaleString()} paid</span> · Pending: ${payroll.summary.totalPending.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Grid: Weekly Chart & Leave approval */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Weekly Attendance Rate - Custom SVG Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">Weekly Attendance Summary</CardTitle>
                <CardDescription className="text-xs">Daily presence rate for this business week</CardDescription>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-emerald-600 font-semibold bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-lg">
                <TrendingUp size={13} />
                <span>+2.4% avg</span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            {/* Custom SVG Line Chart */}
            <div className="relative h-64 w-full">
              <svg className="w-full h-full" viewBox="0 0 500 220" preserveAspectRatio="none">
                {/* Horizontal Gridlines */}
                <line x1="40" y1="20" x2="480" y2="20" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" className="dark:stroke-slate-800" />
                <line x1="40" y1="70" x2="480" y2="70" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" className="dark:stroke-slate-800" />
                <line x1="40" y1="120" x2="480" y2="120" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="4 4" className="dark:stroke-slate-800" />
                <line x1="40" y1="170" x2="480" y2="170" stroke="#e2e8f0" strokeWidth="1.5" className="dark:stroke-slate-800" />

                {/* Y-Axis Labels */}
                <text x="15" y="24" fill="#94a3b8" fontSize="10" className="dark:fill-slate-500 font-medium">100%</text>
                <text x="15" y="74" fill="#94a3b8" fontSize="10" className="dark:fill-slate-500 font-medium">75%</text>
                <text x="15" y="124" fill="#94a3b8" fontSize="10" className="dark:fill-slate-500 font-medium">50%</text>
                <text x="15" y="174" fill="#94a3b8" fontSize="10" className="dark:fill-slate-500 font-medium">0%</text>

                {/* Data Line & Area Gradient */}
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.25"/>
                    <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.0"/>
                  </linearGradient>
                </defs>

                {/* Chart Area Fill */}
                <path
                  d="M 50 170 L 50 30 L 120 36 L 190 24 L 260 42 L 330 32 L 400 140 L 470 170 Z"
                  fill="url(#chartGrad)"
                />

                {/* Chart Line path */}
                <path
                  d="M 50 30 L 120 36 L 190 24 L 260 42 L 330 32 L 400 140 L 470 170"
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Dots on nodes */}
                <circle cx="50" cy="30" r="4.5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                <circle cx="120" cy="36" r="4.5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                <circle cx="190" cy="24" r="4.5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                <circle cx="260" cy="42" r="4.5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                <circle cx="330" cy="32" r="4.5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                <circle cx="400" cy="140" r="4.5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />
                <circle cx="470" cy="170" r="4.5" fill="#ffffff" stroke="#4f46e5" strokeWidth="2.5" />

                {/* Day Labels */}
                <text x="50" y="195" fill="#64748b" fontSize="10.5" textAnchor="middle" className="dark:fill-slate-400 font-medium">Mon</text>
                <text x="120" y="195" fill="#64748b" fontSize="10.5" textAnchor="middle" className="dark:fill-slate-400 font-medium">Tue</text>
                <text x="190" y="195" fill="#64748b" fontSize="10.5" textAnchor="middle" className="dark:fill-slate-400 font-medium">Wed</text>
                <text x="260" y="195" fill="#64748b" fontSize="10.5" textAnchor="middle" className="dark:fill-slate-400 font-medium">Thu</text>
                <text x="330" y="195" fill="#64748b" fontSize="10.5" textAnchor="middle" className="dark:fill-slate-400 font-medium">Fri</text>
                <text x="400" y="195" fill="#64748b" fontSize="10.5" textAnchor="middle" className="dark:fill-slate-400 font-medium">Sat</text>
                <text x="470" y="195" fill="#64748b" fontSize="10.5" textAnchor="middle" className="dark:fill-slate-400 font-medium">Sun</text>
              </svg>
            </div>
            <div className="flex items-center justify-center space-x-6 text-xs text-slate-500 dark:text-slate-400 mt-4 border-t border-slate-100 dark:border-slate-800 pt-3">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-600" />
                <span>Attendance Rate</span>
              </div>
              <div>
                <span>Weekday Average: <span className="font-semibold text-slate-800 dark:text-slate-200">92.6%</span></span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Leave Approvals */}
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Leave Requests</CardTitle>
              {pendingLeaveCount > 0 && (
                <span className="text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-400 px-2 py-0.5 rounded-full">
                  {pendingLeaveCount} Pending
                </span>
              )}
            </div>
            <CardDescription className="text-xs">Quickly approve or reject pending leave requests</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingLeaves.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center text-slate-400">
                <CalendarCheck size={28} className="text-slate-300 dark:text-slate-700 mb-2" />
                <p className="text-xs font-medium">No pending requests</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Everything looks cleared up!</p>
              </div>
            ) : (
              pendingLeaves.slice(0, 3).map((req) => (
                <div key={req.id} className="p-3.5 border border-slate-100 dark:border-slate-800/80 rounded-xl bg-slate-50/50 dark:bg-slate-900/40 space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-250 leading-tight">{req.employeeName}</h4>
                      <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium">{req.type} Leave · {req.days} {req.days === 1 ? 'day' : 'days'}</p>
                    </div>
                    <span className="text-[9px] text-slate-400 font-medium">{req.appliedDate}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 italic line-clamp-1">"{req.reason}"</p>
                  <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800/60">
                    <span className="text-[10px] text-slate-400">{req.startDate} to {req.endDate}</span>
                    <div className="flex space-x-1.5">
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="h-7 w-7 p-0 rounded-md text-red-500 hover:text-red-650 hover:bg-red-50 dark:hover:bg-red-950/20"
                        onClick={() => dispatch(rejectLeaveRequest(req.id))}
                      >
                        <X size={14} />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        className="h-7 w-7 p-0 rounded-md text-emerald-500 hover:text-emerald-650 hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
                        onClick={() => dispatch(approveLeaveRequest(req.id))}
                      >
                        <Check size={14} />
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
            
            {pendingLeaveCount > 3 && (
              <Link 
                to="/leave" 
                className="flex items-center justify-center gap-1.5 text-xs text-indigo-600 hover:underline dark:text-indigo-400 font-semibold pt-1"
              >
                <span>View all leave requests</span>
                <ArrowRight size={13} />
              </Link>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Third row: Recent Activity Feed */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center space-x-2">
            <Clock size={16} className="text-slate-400" />
            <CardTitle className="text-base font-semibold">Recent System Activities</CardTitle>
          </div>
          <CardDescription className="text-xs">Real-time update stream of HRIS operations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative border-l border-slate-100 dark:border-slate-800 ml-3 pl-5 space-y-4 py-1">
            {activities.map((act) => (
              <div key={act.id} className="relative">
                {/* Icon indicator dot */}
                <div className={`absolute -left-[27.5px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white dark:border-slate-950 flex items-center justify-center ${act.color.split(' ')[0]} ${act.color.split(' ')[1]}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-800 dark:text-slate-200">{act.text}</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{act.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
