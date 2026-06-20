import { useState } from 'react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { addEmployee, deleteEmployee } from './employeeSlice';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { Dialog } from '../../components/ui/Dialog';
import { UserPlus, Search, SlidersHorizontal, Trash2, Mail, Phone, Calendar, Briefcase } from 'lucide-react';

export function EmployeePage() {
  const dispatch = useAppDispatch();
  const employees = useAppSelector((state) => state.employees.list);

  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New Employee Form States
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState('');
  const [formDept, setFormDept] = useState('Engineering');
  const [formPhone, setFormPhone] = useState('');
  const [formSalary, setFormSalary] = useState('');
  const [formStatus, setFormStatus] = useState<'Active' | 'Inactive'>('Active');
  const [formJoinDate, setFormJoinDate] = useState(new Date().toISOString().split('T')[0]);

  // Filter handlers
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          emp.role.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDept = selectedDept === 'All' || emp.department === selectedDept;
    const matchesStatus = selectedStatus === 'All' || emp.status === selectedStatus;

    return matchesSearch && matchesDept && matchesStatus;
  });

  const departmentOptions = [
    { value: 'All', label: 'All Departments' },
    { value: 'Engineering', label: 'Engineering' },
    { value: 'Human Resources', label: 'Human Resources' },
    { value: 'Design', label: 'Design' },
    { value: 'Marketing', label: 'Marketing' },
    { value: 'Finance', label: 'Finance' },
  ];

  const statusOptions = [
    { value: 'All', label: 'All Statuses' },
    { value: 'Active', label: 'Active' },
    { value: 'Inactive', label: 'Inactive' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !formRole || !formPhone || !formSalary) {
      alert('Please fill out all fields.');
      return;
    }

    dispatch(addEmployee({
      name: formName,
      email: formEmail,
      role: formRole,
      department: formDept,
      phone: formPhone,
      salary: parseFloat(formSalary) || 0,
      status: formStatus,
      joinDate: formJoinDate,
    }));

    // Reset Form
    setFormName('');
    setFormEmail('');
    setFormRole('');
    setFormDept('Engineering');
    setFormPhone('');
    setFormSalary('');
    setFormStatus('Active');
    setFormJoinDate(new Date().toISOString().split('T')[0]);
    setIsAddOpen(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to remove employee ${name}?`)) {
      dispatch(deleteEmployee(id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Employees</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Manage and monitor organization directory and roles.</p>
        </div>
        <Button 
          onClick={() => setIsAddOpen(true)}
          className="flex items-center gap-1.5 font-semibold text-xs py-2"
        >
          <UserPlus size={16} />
          <span>Add Employee</span>
        </Button>
      </div>

      {/* Filters Card */}
      <Card>
        <CardContent className="p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by ID, name, email, or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 h-10 w-full"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto items-stretch">
            <div className="flex items-center space-x-2">
              <SlidersHorizontal size={14} className="text-slate-400" />
              <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider hidden lg:inline">Filters</span>
            </div>
            
            <Select
              options={departmentOptions}
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="h-10 text-xs font-medium"
            />
            
            <Select
              options={statusOptions}
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="h-10 text-xs font-medium"
            />
          </div>
        </CardContent>
      </Card>

      {/* Directory Table Grid */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs select-none">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/20 text-slate-450 dark:text-slate-400 uppercase tracking-wider font-semibold">
                <th className="py-4 px-6">Employee</th>
                <th className="py-4 px-4">Contact info</th>
                <th className="py-4 px-4">Department & Role</th>
                <th className="py-4 px-4">Status</th>
                <th className="py-4 px-4">Join Date</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredEmployees.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    No employees matching the search filter criteria found.
                  </td>
                </tr>
              ) : (
                filteredEmployees.map((emp) => (
                  <tr 
                    key={emp.id} 
                    className="hover:bg-slate-50/50 dark:hover:bg-slate-900/10 transition-colors"
                  >
                    {/* Employee Profile Identity */}
                    <td className="py-4 px-6 flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 flex items-center justify-center font-bold text-xs shrink-0">
                        {emp.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-800 dark:text-slate-200 text-sm leading-snug">{emp.name}</div>
                        <div className="text-[10px] text-slate-450 dark:text-slate-500 font-semibold">{emp.id}</div>
                      </div>
                    </td>
                    
                    {/* Contact details */}
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-1.5 text-slate-600 dark:text-slate-400">
                        <Mail size={12} className="text-slate-400 shrink-0" />
                        <span className="truncate max-w-[150px]">{emp.email}</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-slate-500 dark:text-slate-500 mt-0.5">
                        <Phone size={12} className="text-slate-400 shrink-0" />
                        <span>{emp.phone}</span>
                      </div>
                    </td>

                    {/* Department & Role */}
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-1.5 text-slate-800 dark:text-slate-250 font-medium">
                        <Briefcase size={12} className="text-slate-400 shrink-0" />
                        <span>{emp.role}</span>
                      </div>
                      <div className="text-[10px] text-slate-450 dark:text-slate-500 mt-0.5">
                        {emp.department}
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4 px-4">
                      <Badge variant={emp.status === 'Active' ? 'success' : 'destructive'}>
                        {emp.status}
                      </Badge>
                    </td>

                    {/* Joined Date */}
                    <td className="py-4 px-4 text-slate-550 dark:text-slate-400 font-medium">
                      <div className="flex items-center space-x-1.5">
                        <Calendar size={12} className="text-slate-400 shrink-0" />
                        <span>{emp.joinDate}</span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-red-500 hover:text-red-750 hover:bg-red-50 dark:hover:bg-red-950/20"
                        onClick={() => handleDelete(emp.id, emp.name)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Add Employee Dialog Form */}
      <Dialog
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        title="Add New Employee"
        description="Add a new member to your organization directory directory."
      >
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="grid grid-cols-2 gap-3.5">
            <div className="col-span-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Full Name</label>
              <Input
                type="text"
                placeholder="Sarah Connor"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                required
              />
            </div>
            
            <div className="col-span-2">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Email Address</label>
              <Input
                type="email"
                placeholder="s.connor@lockin-hris.com"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Role Title</label>
              <Input
                type="text"
                placeholder="Senior Engineering Manager"
                value={formRole}
                onChange={(e) => setFormRole(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Department</label>
              <Select
                options={[
                  { value: 'Engineering', label: 'Engineering' },
                  { value: 'Human Resources', label: 'Human Resources' },
                  { value: 'Design', label: 'Design' },
                  { value: 'Marketing', label: 'Marketing' },
                  { value: 'Finance', label: 'Finance' },
                ]}
                value={formDept}
                onChange={(e) => setFormDept(e.target.value)}
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Phone Number</label>
              <Input
                type="text"
                placeholder="+1 (555) 019-2834"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Annual Salary ($)</label>
              <Input
                type="number"
                placeholder="95000"
                value={formSalary}
                onChange={(e) => setFormSalary(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Join Date</label>
              <Input
                type="date"
                value={formJoinDate}
                onChange={(e) => setFormJoinDate(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Status</label>
              <Select
                options={[
                  { value: 'Active', label: 'Active' },
                  { value: 'Inactive', label: 'Inactive' },
                ]}
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value as 'Active' | 'Inactive')}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2.5 pt-3.5 border-t border-slate-100 dark:border-slate-800 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsAddOpen(false)}
              className="text-xs"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="text-xs"
            >
              Save Employee
            </Button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
