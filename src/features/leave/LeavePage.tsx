import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { approveLeaveRequest, rejectLeaveRequest, addLeaveRequest } from './leaveSlice';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Dialog } from '../../components/ui/Dialog';
import { 
  Plus, 
  Search, 
  Calendar,
  CheckCircle,
  XCircle,
  FileText
} from 'lucide-react';

export function LeavePage() {
  const dispatch = useAppDispatch();
  const requests = useAppSelector((state) => state.leave.requests);
  const employees = useAppSelector((state) => state.employees.list);

  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isApplyOpen, setIsApplyOpen] = useState(false);

  // Leave Form States
  const [formEmpId, setFormEmpId] = useState('');
  const [formType, setFormType] = useState<'Annual' | 'Sick' | 'Maternity' | 'Unpaid' | 'Paternity'>('Annual');
  const [formStart, setFormStart] = useState('');
  const [formEnd, setFormEnd] = useState('');
  const [formDays, setFormDays] = useState('1');
  const [formReason, setFormReason] = useState('');

  // Active employees for dropdown
  const activeEmployees = employees.filter(e => e.status === 'Active');

  const handleApplyLeave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEmpId || !formStart || !formEnd || !formReason) {
      alert('Please fill out all fields.');
      return;
    }
    const emp = employees.find(e => e.id === formEmpId);
    if (!emp) return;

    dispatch(addLeaveRequest({
      employeeId: formEmpId,
      employeeName: emp.name,
      type: formType,
      startDate: formStart,
      endDate: formEnd,
      days: parseInt(formDays, 10) || 1,
      reason: formReason,
    }));

    // Reset Form
    setFormEmpId('');
    setFormType('Annual');
    setFormStart('');
    setFormEnd('');
    setFormDays('1');
    setFormReason('');
    setIsApplyOpen(false);
  };

  const filteredRequests = requests.filter((req) => {
    const matchesSearch = req.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          req.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          req.reason.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || req.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statusOptions = [
    { value: 'All', label: 'All Statuses' },
    { value: 'Pending', label: 'Pending' },
    { value: 'Approved', label: 'Approved' },
    { value: 'Rejected', label: 'Rejected' },
  ];

  const leaveTypes = [
    { value: 'Annual', label: 'Annual Leave' },
    { value: 'Sick', label: 'Sick Leave' },
    { value: 'Maternity', label: 'Maternity Leave' },
    { value: 'Paternity', label: 'Paternity Leave' },
    { value: 'Unpaid', label: 'Unpaid Leave' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Leave Management</h1>
          <p className="text-sm text-slate-550 dark:text-slate-400">Approve, decline, and monitor employee time off schedules.</p>
        </div>
        <Button 
          onClick={() => {
            if (activeEmployees.length === 0) {
              alert('No active employees to submit requests for.');
              return;
            }
            setFormEmpId(activeEmployees[0].id);
            setIsApplyOpen(true);
          }}
          className="flex items-center gap-1.5 font-semibold text-xs py-2"
        >
          <Plus size={16} />
          <span>Apply for Leave</span>
        </Button>
      </div>

      {/* Filters Card */}
      <Card>
        <CardContent className="p-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by name or reason details..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 h-10 w-full"
            />
          </div>
          <div className="flex gap-2 w-full sm:w-auto items-center shrink-0">
            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 text-xs font-medium w-full sm:w-44"
            />
          </div>
        </CardContent>
      </Card>

      {/* Table grid */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs select-none">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/20 text-slate-455 dark:text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-4 px-6">Staff Member</th>
                <th className="py-4 px-4">Type</th>
                <th className="py-4 px-4">Dates & Duration</th>
                <th className="py-4 px-4">Reason</th>
                <th className="py-4 px-4">Applied Date</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No leave requests found matching filter criteria.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((req) => {
                  const badgeVariants = {
                    'Pending': 'warning' as const,
                    'Approved': 'success' as const,
                    'Rejected': 'destructive' as const,
                  };
                  const statusBadge = badgeVariants[req.status] || 'default';

                  return (
                    <tr key={req.id} className="hover:bg-slate-55/40 dark:hover:bg-slate-900/10 transition-colors">
                      {/* Name */}
                      <td className="py-4 px-6">
                        <div className="font-semibold text-slate-800 dark:text-slate-200 text-sm leading-snug">{req.employeeName}</div>
                        <div className="text-[10px] text-slate-450 dark:text-slate-500 font-semibold">{req.employeeId}</div>
                      </td>

                      {/* Leave Type */}
                      <td className="py-4 px-4 font-semibold text-indigo-700 dark:text-indigo-400">
                        {req.type}
                      </td>

                      {/* Dates */}
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-1.5 text-slate-700 dark:text-slate-350 font-medium">
                          <Calendar size={12} className="text-slate-400 shrink-0" />
                          <span>{req.startDate} to {req.endDate}</span>
                        </div>
                        <div className="text-[10px] text-slate-450 dark:text-slate-500 font-semibold mt-0.5">
                          {req.days} {req.days === 1 ? 'Working Day' : 'Working Days'}
                        </div>
                      </td>

                      {/* Reason */}
                      <td className="py-4 px-4 text-slate-600 dark:text-slate-400 max-w-[200px]">
                        <div className="flex items-start space-x-1">
                          <FileText size={12} className="text-slate-400 mt-0.5 shrink-0" />
                          <span className="truncate block" title={req.reason}>{req.reason}</span>
                        </div>
                      </td>

                      {/* Applied Date */}
                      <td className="py-4 px-4 text-slate-500 dark:text-slate-500">
                        {req.appliedDate}
                      </td>

                      {/* Status */}
                      <td className="py-4 px-4">
                        <Badge variant={statusBadge}>
                          {req.status}
                        </Badge>
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-6 text-right">
                        {req.status === 'Pending' ? (
                          <div className="flex justify-end space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 text-xs px-2.5 text-red-600 hover:bg-red-50 hover:text-red-700 border-red-200 dark:border-red-900/50 dark:hover:bg-red-950/20 dark:text-red-400"
                              onClick={() => dispatch(rejectLeaveRequest(req.id))}
                            >
                              Reject
                            </Button>
                            <Button
                              size="sm"
                              className="h-8 text-xs px-2.5 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-700"
                              onClick={() => dispatch(approveLeaveRequest(req.id))}
                            >
                              Approve
                            </Button>
                          </div>
                        ) : (
                          <div className="flex justify-end text-slate-400 dark:text-slate-600 font-semibold items-center space-x-1 select-none pr-4 text-[10px] uppercase tracking-wider">
                            {req.status === 'Approved' ? (
                              <div className="flex items-center space-x-1 text-emerald-500">
                                <CheckCircle size={13} />
                                <span>Approved</span>
                              </div>
                            ) : (
                              <div className="flex items-center space-x-1 text-red-500">
                                <XCircle size={13} />
                                <span>Rejected</span>
                              </div>
                            )}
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

      {/* Apply Leave Modal */}
      <Dialog
        isOpen={isApplyOpen}
        onClose={() => setIsApplyOpen(false)}
        title="Apply for Time Off"
        description="Submit a leave application request on behalf of an active employee."
      >
        <form onSubmit={handleApplyLeave} className="space-y-4 pt-2">
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Select Employee</label>
            <Select
              options={activeEmployees.map(emp => ({
                value: emp.id,
                label: `${emp.name} (${emp.id} - ${emp.department})`
              }))}
              value={formEmpId}
              onChange={(e) => setFormEmpId(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Leave Type</label>
              <Select
                options={leaveTypes}
                value={formType}
                onChange={(e) => setFormType(e.target.value as any)}
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Total Days</label>
              <Input
                type="number"
                min="1"
                max="90"
                value={formDays}
                onChange={(e) => setFormDays(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Start Date</label>
              <Input
                type="date"
                value={formStart}
                onChange={(e) => setFormStart(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">End Date</label>
              <Input
                type="date"
                value={formEnd}
                onChange={(e) => setFormEnd(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Reason for Leave</label>
            <textarea
              rows={3}
              placeholder="e.g. Attending dental checkup, family wedding, etc."
              value={formReason}
              onChange={(e) => setFormReason(e.target.value)}
              className="flex w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-800 dark:bg-slate-950 dark:focus-visible:ring-indigo-400"
              required
            />
          </div>

          <div className="flex justify-end space-x-2.5 pt-3.5 border-t border-slate-100 dark:border-slate-800 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsApplyOpen(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="text-xs font-semibold"
            >
              Submit Application
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
