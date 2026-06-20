import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { clockInRecord, clockOutRecord } from './attendanceSlice';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Dialog } from '../../components/ui/Dialog';
import { 
  CalendarCheck, 
  Clock, 
  AlertCircle, 
  UserCheck, 
  Search,
  Filter,
  CheckCircle,
  LogIn
} from 'lucide-react';

export function AttendancePage() {
  const dispatch = useAppDispatch();
  const attendance = useAppSelector((state) => state.attendance);
  const employees = useAppSelector((state) => state.employees.list);

  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [isClockInOpen, setIsClockInOpen] = useState(false);
  const [selectedEmpId, setSelectedEmpId] = useState('');
  const [clockInTime, setClockInTime] = useState('08:30');

  // Filter employees who haven't clocked in today yet
  const dateStr = new Date().toISOString().split('T')[0];
  const activeEmployees = employees.filter(e => e.status === 'Active');
  
  const employeesNotClockedIn = activeEmployees.filter(emp => {
    return !attendance.records.some(rec => rec.employeeId === emp.id && rec.date === dateStr);
  });

  const handleClockIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmpId) {
      alert('Please select an employee.');
      return;
    }
    const emp = employees.find(e => e.id === selectedEmpId);
    if (!emp) return;

    // Convert 24h clockInTime string to "HH:MM AM/PM" format
    const [hourStr, minStr] = clockInTime.split(':');
    const hour = parseInt(hourStr, 10);
    const suffix = hour >= 12 ? 'PM' : 'AM';
    const dispHour = hour % 12 || 12;
    const formattedTime = `${dispHour.toString().padStart(2, '0')}:${minStr} ${suffix}`;

    dispatch(clockInRecord({
      employeeId: selectedEmpId,
      name: emp.name,
      time: formattedTime,
    }));

    // Reset Form
    setSelectedEmpId('');
    setClockInTime('08:30');
    setIsClockInOpen(false);
  };

  const handleClockOut = (empId: string) => {
    const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    dispatch(clockOutRecord({
      employeeId: empId,
      time: timeNow
    }));
  };

  const filteredRecords = attendance.records.filter((rec) => {
    const matchesSearch = rec.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          rec.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === 'All' || rec.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const statusOptions = [
    { value: 'All', label: 'All Statuses' },
    { value: 'On Time', label: 'On Time' },
    { value: 'Late', label: 'Late' },
    { value: 'Half Day', label: 'Half Day' },
    { value: 'Absent', label: 'Absent' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Attendance Logs</h1>
          <p className="text-sm text-slate-550 dark:text-slate-400">Track and manage daily clock-in/out records for your staff.</p>
        </div>
        <Button 
          onClick={() => {
            if (employeesNotClockedIn.length === 0) {
              alert('All active employees have already clocked in today!');
              return;
            }
            setSelectedEmpId(employeesNotClockedIn[0]?.id || '');
            setIsClockInOpen(true);
          }}
          className="flex items-center gap-1.5 font-semibold text-xs py-2"
        >
          <LogIn size={16} />
          <span>Clock In Staff</span>
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Present Today */}
        <Card>
          <CardContent className="p-5 flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
              <UserCheck size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-400 uppercase tracking-wider">Present Today</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">{attendance.summary.presentToday} Staff</h3>
            </div>
          </CardContent>
        </Card>

        {/* Late Checkins */}
        <Card>
          <CardContent className="p-5 flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-red-50 text-red-655 dark:bg-red-950/40 dark:text-red-400">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-400 uppercase tracking-wider">Late Today</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">{attendance.summary.lateToday} Staff</h3>
            </div>
          </CardContent>
        </Card>

        {/* Absent */}
        <Card>
          <CardContent className="p-5 flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
              <AlertCircle size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-400 uppercase tracking-wider">Absent Today</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">{attendance.summary.absentToday} Staff</h3>
            </div>
          </CardContent>
        </Card>

        {/* Rate */}
        <Card>
          <CardContent className="p-5 flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-indigo-50 text-indigo-650 dark:bg-indigo-950/40 dark:text-indigo-400">
              <CalendarCheck size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-400 uppercase tracking-wider">Attendance Rate</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">{attendance.summary.attendanceRate}%</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters Card */}
      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by ID or employee name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 h-10 w-full"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto items-center shrink-0">
            <Filter size={14} className="text-slate-400 mr-1" />
            <Select
              options={statusOptions}
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="h-10 text-xs font-medium w-full sm:w-44"
            />
          </div>
        </CardContent>
      </Card>

      {/* Table of logs */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs select-none">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/20 text-slate-450 dark:text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-4 px-6">Staff Member</th>
                <th className="py-4 px-4">Date</th>
                <th className="py-4 px-4">Clock In</th>
                <th className="py-4 px-4">Clock Out</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No clock-in/out records found matching filter criteria.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((rec) => {
                  const statusColors = {
                    'On Time': 'success' as const,
                    'Late': 'destructive' as const,
                    'Half Day': 'warning' as const,
                    'Absent': 'outline' as const,
                  };
                  const badgeVariant = statusColors[rec.status] || 'default';

                  return (
                    <tr key={rec.id} className="hover:bg-slate-55/40 dark:hover:bg-slate-900/10 transition-colors">
                      {/* Name */}
                      <td className="py-4 px-6">
                        <div className="font-semibold text-slate-800 dark:text-slate-200 text-sm leading-snug">{rec.employeeName}</div>
                        <div className="text-[10px] text-slate-450 dark:text-slate-500 font-semibold">{rec.employeeId}</div>
                      </td>

                      {/* Date */}
                      <td className="py-4 px-4 font-medium text-slate-600 dark:text-slate-400">
                        {rec.date}
                      </td>

                      {/* Clock In */}
                      <td className="py-4 px-4 font-medium text-slate-700 dark:text-slate-350">
                        <div className="flex items-center space-x-1">
                          <LogIn size={12} className="text-slate-400" />
                          <span>{rec.clockIn}</span>
                        </div>
                      </td>

                      {/* Clock Out */}
                      <td className="py-4 px-4 font-medium text-slate-700 dark:text-slate-350">
                        {rec.clockOut ? (
                          <div className="flex items-center space-x-1">
                            <Clock size={12} className="text-emerald-500" />
                            <span>{rec.clockOut}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 italic">Still Active</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4">
                        <Badge variant={badgeVariant}>
                          {rec.status}
                        </Badge>
                      </td>

                      {/* Action */}
                      <td className="py-4 px-6 text-right">
                        {!rec.clockOut ? (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 text-xs font-semibold py-1 border-indigo-200 text-indigo-700 hover:bg-indigo-50 dark:border-indigo-900/50 dark:text-indigo-400 dark:hover:bg-indigo-950/20"
                            onClick={() => handleClockOut(rec.employeeId)}
                          >
                            Clock Out
                          </Button>
                        ) : (
                          <div className="flex justify-end text-emerald-500 font-semibold items-center space-x-1 select-none pr-4">
                            <CheckCircle size={14} />
                            <span className="text-[10px] uppercase tracking-wider">Complete</span>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Clock In Modal Dialog */}
      <Dialog
        isOpen={isClockInOpen}
        onClose={() => setIsClockInOpen(false)}
        title="Mock Clock In Staff"
        description="Manually record a today clock-in entry for an employee."
      >
        <form onSubmit={handleClockIn} className="space-y-4 pt-2">
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Select Employee</label>
            <Select
              options={employeesNotClockedIn.map(emp => ({
                value: emp.id,
                label: `${emp.name} (${emp.id} - ${emp.department})`
              }))}
              value={selectedEmpId}
              onChange={(e) => setSelectedEmpId(e.target.value)}
            />
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Clock In Time</label>
            <Input
              type="time"
              value={clockInTime}
              onChange={(e) => setClockInTime(e.target.value)}
              required
            />
            <p className="text-[10px] text-slate-400 mt-1 italic">Note: Entries after 09:00 AM are classified as "Late".</p>
          </div>

          <div className="flex justify-end space-x-2.5 pt-3.5 border-t border-slate-100 dark:border-slate-800 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsClockInOpen(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="text-xs font-semibold"
            >
              Confirm Clock In
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
