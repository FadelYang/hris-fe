import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { paySalary, addPayslip } from './payrollSlice';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Dialog } from '../../components/ui/Dialog';
import { 
  Plus, 
  Search, 
  Receipt,
  CreditCard,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export function PayrollPage() {
  const dispatch = useAppDispatch();
  const payroll = useAppSelector((state) => state.payroll);
  const employees = useAppSelector((state) => state.employees.list);

  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);

  // Form States
  const [formEmpId, setFormEmpId] = useState('');
  const [formMonth, setFormMonth] = useState('June 2026');
  const [formBasic, setFormBasic] = useState('');
  const [formAllowances, setFormAllowances] = useState('0');
  const [formDeductions, setFormDeductions] = useState('0');
  const [formStatus, setFormStatus] = useState<'Paid' | 'Pending'>('Pending');

  const activeEmployees = employees.filter(e => e.status === 'Active');

  const handleGeneratePayslip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEmpId || !formBasic) {
      alert('Please fill out all fields.');
      return;
    }
    const emp = employees.find(e => e.id === formEmpId);
    if (!emp) return;

    dispatch(addPayslip({
      employeeId: formEmpId,
      employeeName: emp.name,
      month: formMonth,
      basicSalary: parseFloat(formBasic) || 0,
      allowances: parseFloat(formAllowances) || 0,
      deductions: parseFloat(formDeductions) || 0,
      status: formStatus
    }));

    // Reset Form
    setFormEmpId('');
    setFormMonth('June 2026');
    setFormBasic('');
    setFormAllowances('0');
    setFormDeductions('0');
    setFormStatus('Pending');
    setIsGenerateOpen(false);
  };

  const handleDisburse = (id: string, name: string) => {
    if (confirm(`Confirm disbursement of salary to ${name}?`)) {
      dispatch(paySalary(id));
    }
  };

  // Populate basic salary when selecting employee in form
  const handleEmpChange = (empId: string) => {
    setFormEmpId(empId);
    const emp = employees.find(e => e.id === empId);
    if (emp) {
      // Basic salary is monthly base (annual / 12) rounded
      setFormBasic(Math.round(emp.salary / 12).toString());
    }
  };

  const filteredPayslips = payroll.payslips.filter((payslip) => {
    const matchesSearch = payslip.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          payslip.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          payslip.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || payslip.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const statusOptions = [
    { value: 'All', label: 'All Statuses' },
    { value: 'Paid', label: 'Paid' },
    { value: 'Pending', label: 'Pending' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Payroll Operations</h1>
          <p className="text-sm text-slate-550 dark:text-slate-400">Generate payslips, disburse salaries, and manage operational expenditure.</p>
        </div>
        <Button 
          onClick={() => {
            if (activeEmployees.length === 0) {
              alert('No active employees to generate payslips for.');
              return;
            }
            // Trigger default populate
            handleEmpChange(activeEmployees[0].id);
            setIsGenerateOpen(true);
          }}
          className="flex items-center gap-1.5 font-semibold text-xs py-2"
        >
          <Plus size={16} />
          <span>Generate Payslip</span>
        </Button>
      </div>

      {/* Financial Overview Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
        {/* Total Cost */}
        <Card>
          <CardContent className="p-5 flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-indigo-50 text-indigo-650 dark:bg-indigo-950/40 dark:text-indigo-400">
              <CreditCard size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-400 uppercase tracking-wider">Total Ledger ({payroll.summary.disbursedMonth})</p>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                ${(payroll.summary.totalPaid + payroll.summary.totalPending).toLocaleString()}
              </h3>
            </div>
          </CardContent>
        </Card>

        {/* Disbursed Ledger */}
        <Card>
          <CardContent className="p-5 flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
              <CheckCircle size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-455 dark:text-slate-400 uppercase tracking-wider">Disbursed (Paid)</p>
              <h3 className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                ${payroll.summary.totalPaid.toLocaleString()}
              </h3>
            </div>
          </CardContent>
        </Card>

        {/* Outstanding Pending Ledger */}
        <Card>
          <CardContent className="p-5 flex items-center space-x-4">
            <div className="p-3 rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
              <AlertCircle size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-450 dark:text-slate-400 uppercase tracking-wider">Outstanding (Pending)</p>
              <h3 className="text-xl font-bold text-amber-600 dark:text-amber-400 mt-0.5">
                ${payroll.summary.totalPending.toLocaleString()}
              </h3>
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
              placeholder="Search by ID or staff member..."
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

      {/* Payslip directory table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs select-none">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/20 text-slate-455 dark:text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-4 px-6">Payslip ID</th>
                <th className="py-4 px-4">Staff Member</th>
                <th className="py-4 px-4">Month</th>
                <th className="py-4 px-4">Basic Base</th>
                <th className="py-4 px-4">Allowances</th>
                <th className="py-4 px-4">Deductions</th>
                <th className="py-4 px-4 font-bold text-slate-800 dark:text-slate-200">Net salary</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredPayslips.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-400">
                    No payslip records found matching filter criteria.
                  </td>
                </tr>
              ) : (
                filteredPayslips.map((pay) => (
                  <tr key={pay.id} className="hover:bg-slate-55/40 dark:hover:bg-slate-900/10 transition-colors">
                    {/* Payslip ID */}
                    <td className="py-4 px-6 font-semibold text-slate-500 dark:text-slate-400">
                      {pay.id}
                    </td>

                    {/* Staff */}
                    <td className="py-4 px-4">
                      <div className="font-semibold text-slate-800 dark:text-slate-200 text-sm leading-snug">{pay.employeeName}</div>
                      <div className="text-[10px] text-slate-450 dark:text-slate-500 font-semibold">{pay.employeeId}</div>
                    </td>

                    {/* Month */}
                    <td className="py-4 px-4 font-semibold text-slate-655 dark:text-slate-400">
                      {pay.month}
                    </td>

                    {/* Basic */}
                    <td className="py-4 px-4 font-medium text-slate-600 dark:text-slate-400">
                      ${pay.basicSalary.toLocaleString()}
                    </td>

                    {/* Allowances */}
                    <td className="py-4 px-4 text-emerald-600 dark:text-emerald-450 font-medium">
                      +${pay.allowances.toLocaleString()}
                    </td>

                    {/* Deductions */}
                    <td className="py-4 px-4 text-red-500 dark:text-red-400 font-medium">
                      -${pay.deductions.toLocaleString()}
                    </td>

                    {/* Net Salary */}
                    <td className="py-4 px-4 font-bold text-sm text-slate-900 dark:text-slate-50">
                      ${pay.netSalary.toLocaleString()}
                    </td>

                    {/* Status */}
                    <td className="py-4 px-4">
                      <Badge variant={pay.status === 'Paid' ? 'success' : 'warning'}>
                        {pay.status}
                      </Badge>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      {pay.status === 'Pending' ? (
                        <Button
                          size="sm"
                          className="h-8 text-xs font-semibold py-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                          onClick={() => handleDisburse(pay.id, pay.employeeName)}
                        >
                          Disburse
                        </Button>
                      ) : (
                        <div className="flex justify-end text-emerald-500 font-semibold items-center space-x-1 select-none pr-4 text-[10px] uppercase tracking-wider">
                          <Receipt size={13} />
                          <span>Disbursed</span>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Generate Payslip Modal Dialog */}
      <Dialog
        isOpen={isGenerateOpen}
        onClose={() => setIsGenerateOpen(false)}
        title="Generate Monthly Payslip"
        description="Compute and issue a salary payslip ledger for an active employee."
      >
        <form onSubmit={handleGeneratePayslip} className="space-y-4 pt-2">
          <div>
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Select Employee</label>
            <Select
              options={activeEmployees.map(emp => ({
                value: emp.id,
                label: `${emp.name} (${emp.id} - Base $${Math.round(emp.salary/12).toLocaleString()}/mo)`
              }))}
              value={formEmpId}
              onChange={(e) => handleEmpChange(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Payout Month</label>
              <Select
                options={[
                  { value: 'June 2026', label: 'June 2026' },
                  { value: 'July 2026', label: 'July 2026' },
                  { value: 'August 2026', label: 'August 2026' },
                ]}
                value={formMonth}
                onChange={(e) => setFormMonth(e.target.value)}
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Basic Salary ($)</label>
              <Input
                type="number"
                value={formBasic}
                onChange={(e) => setFormBasic(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Allowances ($)</label>
              <Input
                type="number"
                value={formAllowances}
                onChange={(e) => setFormAllowances(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Deductions ($)</label>
              <Input
                type="number"
                value={formDeductions}
                onChange={(e) => setFormDeductions(e.target.value)}
                required
              />
            </div>

            <div className="col-span-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Disbursement Status</label>
              <Select
                options={[
                  { value: 'Pending', label: 'Hold / Pending Verification' },
                  { value: 'Paid', label: 'Direct Disburse / Paid' },
                ]}
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value as 'Paid' | 'Pending')}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2.5 pt-3.5 border-t border-slate-100 dark:border-slate-800 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsGenerateOpen(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="text-xs font-semibold"
            >
              Generate & Record
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
