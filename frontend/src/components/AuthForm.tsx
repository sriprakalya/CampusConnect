'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, GraduationCap, ShieldCheck } from 'lucide-react';
import { Department, UserRole } from '@/types';
import { DEPARTMENTS } from '@/data/sampleData';
import { useCampus } from '@/context/CampusContext';

interface AuthFormProps {
  role: UserRole;
  mode: 'login' | 'register';
}

export default function AuthForm({ role, mode }: AuthFormProps) {
  const router = useRouter();
  const { login, demoLogin, register } = useCampus();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState<Department>('Computer Science');
  const [idNumber, setIdNumber] = useState('');
  const [extraField, setExtraField] = useState(
    role === 'student' ? '3rd Year (B.Tech)' : 'Assistant Professor'
  );
  const [error, setError] = useState('');

  const isStudent = role === 'student';
  const isLogin = mode === 'login';
  const dashboardPath = isStudent ? '/student/dashboard' : '/staff/dashboard';
  const switchPath = isStudent
    ? isLogin
      ? '/student/register'
      : '/student/login'
    : isLogin
    ? '/staff/register'
    : '/staff/login';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const result = login(role, email, password);
      if (!result.success) {
        setError(result.error || 'Invalid credentials.');
        return;
      }
      router.push(dashboardPath);
    } else {
      if (!name.trim()) {
        setError('Please enter your full name.');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setError('Please enter a valid college email address.');
        return;
      }
      if (password.trim().length < 4) {
        setError('Password must be at least 4 characters.');
        return;
      }
      const result = register({
        name,
        email,
        role,
        department,
        studentId: isStudent ? idNumber : undefined,
        yearOfStudy: isStudent ? extraField : undefined,
        staffId: !isStudent ? idNumber : undefined,
        designation: !isStudent ? extraField : undefined,
      });
      if (!result.success) {
        setError(result.error || 'Registration failed.');
        return;
      }
      router.push(dashboardPath);
    }
  };

  const handleDemoLogin = () => {
    demoLogin(role);
    router.push(dashboardPath);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-900 mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portal Selection
        </Link>

        <div className="flex items-center gap-3 mb-2">
          <div className="h-10 w-10 rounded-xl bg-blue-900 text-white flex items-center justify-center">
            {isStudent ? (
              <GraduationCap className="h-5 w-5" />
            ) : (
              <ShieldCheck className="h-5 w-5" />
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {isStudent ? 'Student' : 'Staff'} {isLogin ? 'Sign In' : 'Registration'}
            </h1>
            <p className="text-sm text-slate-500">
              CampusConnect {isStudent ? 'Student Portal' : 'Faculty & Staff Portal'}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-7 px-6 shadow-xs border border-slate-200 rounded-2xl sm:px-8">
          {error && (
            <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isStudent ? 'e.g., Aarav Sharma' : 'e.g., Dr. Priya Nair'}
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                College Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  isStudent
                    ? 'student@campusconnect.edu'
                    : 'faculty@campusconnect.edu'
                }
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
              />
            </div>

            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Department
                  </label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value as Department)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
                  >
                    {DEPARTMENTS.filter((d) => d !== 'All Departments').map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      {isStudent ? 'Student ID' : 'Staff ID'}
                    </label>
                    <input
                      type="text"
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                      placeholder={isStudent ? 'CS2026001' : 'FAC-CS-109'}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      {isStudent ? 'Year of Study' : 'Designation'}
                    </label>
                    <input
                      type="text"
                      value={extraField}
                      onChange={(e) => setExtraField(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (min. 4 chars)"
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/15"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-5 pt-5 border-t border-slate-200">
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-900 hover:bg-blue-100 transition-colors cursor-pointer"
            >
              Quick Demo {isStudent ? 'Student' : 'Staff'} Login
            </button>
            <p className="mt-2 text-center text-xs text-slate-500">
              Instant access with preloaded sample data
            </p>
          </div>

          <p className="mt-6 text-center text-sm text-slate-600">
            {isLogin ? "Don't have an account? " : 'Already registered? '}
            <Link
              href={switchPath}
              className="font-semibold text-blue-800 hover:text-blue-950"
            >
              {isLogin ? 'Register here' : 'Sign in'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
