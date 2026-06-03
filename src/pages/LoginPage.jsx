import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/common/Button';
import { UserCog, User } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (role) => {
    login(role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 p-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-lg mx-auto mb-4 shadow-lg shadow-primary-500/20">TF</div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Welcome to TaskFlow</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Choose your role to get started</p>
        </div>

        <div className="space-y-4">
          <button
            onClick={() => handleLogin('admin')}
            className="w-full p-5 rounded-2xl border-2 border-primary-200 dark:border-primary-500/30 bg-white dark:bg-slate-800 hover:border-primary-500 hover:shadow-lg hover:shadow-primary-500/10 transition-all duration-300 text-left group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary-50 dark:bg-primary-500/10 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform">
                <UserCog size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-white">Admin / Team Lead</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Full analytics, task management, and team oversight</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => handleLogin('user')}
            className="w-full p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary-300 dark:hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300 text-left group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 group-hover:scale-110 transition-transform">
                <User size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-white">Individual Contributor</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Personal tasks, focus mode, and your stats</p>
              </div>
            </div>
          </button>
        </div>

        <p className="text-center mt-8 text-xs text-slate-400">
          This is a demo — all data is stored locally in your browser.
        </p>
      </motion.div>
    </div>
  );
}
