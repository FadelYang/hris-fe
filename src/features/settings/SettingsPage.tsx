import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { 
  Bell, 
  ShieldCheck, 
  Building, 
  Save,
  CheckCircle2
} from 'lucide-react';

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'general' | 'notifications' | 'security'>('general');
  const [successMsg, setSuccessMsg] = useState('');

  // Settings states
  const [companyName, setCompanyName] = useState('Lock-In Enterprise Ltd');
  const [timezone, setTimezone] = useState('UTC+07:00 (Jakarta)');
  const [currency, setCurrency] = useState('USD ($)');
  
  // Notification states
  const [emailOnLeave, setEmailOnLeave] = useState(true);
  const [emailOnLate, setEmailOnLate] = useState(false);
  const [emailOnDisbursed, setEmailOnDisbursed] = useState(true);

  // Security states
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const triggerSuccess = (message: string) => {
    setSuccessMsg(message);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    triggerSuccess('General settings updated successfully.');
  };

  const handleSaveNotifications = (e: React.FormEvent) => {
    e.preventDefault();
    triggerSuccess('Notification preferences saved.');
  };

  const handleSaveSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('New passwords do not match!');
      return;
    }
    triggerSuccess('Security credentials updated.');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Settings</h1>
          <p className="text-sm text-slate-550 dark:text-slate-400">Configure global preferences, alert triggers, and credentials.</p>
        </div>

        {successMsg && (
          <div className="flex items-center space-x-2 text-emerald-650 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/30 px-3.5 py-1.5 rounded-lg text-xs font-semibold animate-fade-in shrink-0">
            <CheckCircle2 size={15} />
            <span>{successMsg}</span>
          </div>
        )}
      </div>

      {/* Tabs Layout */}
      <div className="grid gap-6 md:grid-cols-4">
        {/* Left Side: Tabs buttons */}
        <div className="md:col-span-1 flex flex-row md:flex-col gap-1.5 overflow-x-auto pb-2 md:pb-0">
          <button
            onClick={() => setActiveTab('general')}
            className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
              activeTab === 'general'
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-50'
            }`}
          >
            <Building size={16} />
            <span>General Config</span>
          </button>
          
          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
              activeTab === 'notifications'
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-50'
            }`}
          >
            <Bell size={16} />
            <span>Notifications</span>
          </button>
          
          <button
            onClick={() => setActiveTab('security')}
            className={`flex items-center space-x-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-150 ${
              activeTab === 'security'
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/10'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-50'
            }`}
          >
            <ShieldCheck size={16} />
            <span>Security & Keys</span>
          </button>
        </div>

        {/* Right Side: Tab Form Panel */}
        <div className="md:col-span-3">
          {activeTab === 'general' && (
            <Card>
              <form onSubmit={handleSaveGeneral}>
                <CardHeader>
                  <CardTitle className="text-base font-semibold">General Settings</CardTitle>
                  <CardDescription className="text-xs">Adjust your organization profile preferences.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Company Name</label>
                      <Input
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Timezone Location</label>
                      <Select
                        options={[
                          { value: 'UTC+07:00 (Jakarta)', label: 'UTC+07:00 (Jakarta)' },
                          { value: 'UTC-05:00 (New York)', label: 'UTC-05:00 (New York)' },
                          { value: 'UTC+00:00 (London)', label: 'UTC+00:00 (London)' },
                          { value: 'UTC+09:00 (Tokyo)', label: 'UTC+09:00 (Tokyo)' },
                        ]}
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Base Currency</label>
                      <Select
                        options={[
                          { value: 'USD ($)', label: 'USD ($)' },
                          { value: 'EUR (€)', label: 'EUR (€)' },
                          { value: 'GBP (£)', label: 'GBP (£)' },
                        ]}
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-end">
                  <Button type="submit" className="text-xs font-semibold flex items-center gap-1.5">
                    <Save size={14} />
                    <span>Save Preferences</span>
                  </Button>
                </CardFooter>
              </form>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card>
              <form onSubmit={handleSaveNotifications}>
                <CardHeader>
                  <CardTitle className="text-base font-semibold">Notification Preferences</CardTitle>
                  <CardDescription className="text-xs">Specify which events trigger admin email warnings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3.5">
                    <label className="flex items-start space-x-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={emailOnLeave}
                        onChange={(e) => setEmailOnLeave(e.target.checked)}
                        className="rounded border-slate-350 text-indigo-600 focus:ring-indigo-500 h-4 w-4 mt-0.5"
                      />
                      <div>
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">New Leave Applications</span>
                        <p className="text-[10.5px] text-slate-450 dark:text-slate-400 mt-0.5 leading-snug">
                          Receive alerts immediately when employees submit requests.
                        </p>
                      </div>
                    </label>

                    <label className="flex items-start space-x-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={emailOnLate}
                        onChange={(e) => setEmailOnLate(e.target.checked)}
                        className="rounded border-slate-350 text-indigo-600 focus:ring-indigo-500 h-4 w-4 mt-0.5"
                      />
                      <div>
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Late Check-ins</span>
                        <p className="text-[10.5px] text-slate-450 dark:text-slate-400 mt-0.5 leading-snug">
                          Alert me daily when staff clock in past the standard cutoff hour.
                        </p>
                      </div>
                    </label>

                    <label className="flex items-start space-x-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={emailOnDisbursed}
                        onChange={(e) => setEmailOnDisbursed(e.target.checked)}
                        className="rounded border-slate-350 text-indigo-600 focus:ring-indigo-500 h-4 w-4 mt-0.5"
                      />
                      <div>
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Disbursement Complete Receipts</span>
                        <p className="text-[10.5px] text-slate-450 dark:text-slate-400 mt-0.5 leading-snug">
                          Send email confirmations to staff when monthly payslips are paid.
                        </p>
                      </div>
                    </label>
                  </div>
                </CardContent>
                <CardFooter className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-end">
                  <Button type="submit" className="text-xs font-semibold flex items-center gap-1.5">
                    <Save size={14} />
                    <span>Save Alerts</span>
                  </Button>
                </CardFooter>
              </form>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card>
              <form onSubmit={handleSaveSecurity}>
                <CardHeader>
                  <CardTitle className="text-base font-semibold">Security Settings</CardTitle>
                  <CardDescription className="text-xs">Update your administrative credentials.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3.5">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Current Password</label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">New Password</label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Confirm New Password</label>
                      <Input
                        type="password"
                        placeholder="••••••••"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-end">
                  <Button type="submit" className="text-xs font-semibold flex items-center gap-1.5">
                    <Save size={14} />
                    <span>Change Credentials</span>
                  </Button>
                </CardFooter>
              </form>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
