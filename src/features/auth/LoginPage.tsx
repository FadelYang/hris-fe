import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { loginSuccess, loginFailure, clearError } from './authSlice';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const error = useAppSelector((state) => state.auth.error);

  // Default pre-filled credentials for ease of testing
  const [email, setEmail] = useState('admin@lockin.com');
  const [password, setPassword] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    dispatch(clearError());

    // Mock validation logic
    setTimeout(() => {
      if (email === 'admin@lockin.com' && password === 'admin') {
        dispatch(loginSuccess({
          name: 'Admin Demo',
          email: 'admin.demo@lockin-hris.com',
          role: 'Super HR Administrator'
        }));
        navigate('/', { replace: true });
      } else {
        dispatch(loginFailure('Invalid email address or administrative password.'));
      }
      setIsLoading(false);
    }, 800); // Small delay to feel production-like
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-900 px-4 transition-colors duration-150 select-none">
      <div className="w-full max-w-md space-y-6">
        
        {/* Organization Brand Logo */}
        <div className="flex flex-col items-center justify-center space-y-2.5 text-center">
          <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-indigo-650 shadow-lg shadow-indigo-600/30 text-white animate-bounce-slow">
            <span className="text-xl font-extrabold tracking-wider">L</span>
          </div>
          <div>
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-none">
              LOCK-IN<span className="text-indigo-650 dark:text-indigo-400"> HRIS</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
              Human Resource Information System Portal
            </p>
          </div>
        </div>

        {/* Login Credentials Card */}
        <Card className="border border-slate-200/80 bg-white/70 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/60 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-250">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-bold text-center text-slate-850 dark:text-slate-100">Administrative Login</CardTitle>
            <CardDescription className="text-[11px] text-center">
              Please enter your credentials to access the admin dashboard.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {error && (
              <div className="flex items-start space-x-2.5 p-3 rounded-lg bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 border border-red-100 dark:border-red-900/30 text-xs leading-relaxed animate-shake">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              {/* Email */}
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-9 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-655 transition-colors"
                  >
                    {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full text-xs font-semibold py-2.5 shadow-md mt-2"
                disabled={isLoading}
              >
                {isLoading ? 'Verifying Credentials...' : 'Sign In'}
              </Button>
            </form>

            {/* Mock Credentials Helper */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-2">
              <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 rounded-xl space-y-1.5">
                <div className="flex items-center space-x-1.5 text-slate-550 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">
                  <HelpCircle size={13} className="text-indigo-650 dark:text-indigo-400" />
                  <span>Developer Sandbox Access</span>
                </div>
                <p className="text-[10px] text-slate-500 leading-snug">
                  Use the pre-filled mock admin login details directly to sign in:
                </p>
                <div className="text-[10.5px] font-mono text-slate-700 dark:text-slate-300 space-y-0.5 pl-1.5 border-l-2 border-indigo-500/50 mt-1">
                  <div>Email: <span className="font-semibold text-slate-900 dark:text-white">admin@lockin.com</span></div>
                  <div>Password: <span className="font-semibold text-slate-900 dark:text-white">admin</span></div>
                </div>
              </div>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
