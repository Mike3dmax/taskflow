import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-xs">TF</div>
              <span className="font-bold text-lg text-slate-800 dark:text-white">TaskFlow</span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs leading-relaxed">Professional productivity tools designed to help you organize, track, and accomplish what matters most.</p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-800 dark:text-white uppercase tracking-wider mb-3">Product</h4>
            <ul className="space-y-2">
              {['Features', 'Pricing', 'Changelog', 'Roadmap'].map(item => (
                <li key={item}><a href="#" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-500 transition">{item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-slate-800 dark:text-white uppercase tracking-wider mb-3">Company</h4>
            <ul className="space-y-2">
              {['About', 'Blog', 'Careers', 'Contact'].map(item => (
                <li key={item}><a href="#" className="text-sm text-slate-500 dark:text-slate-400 hover:text-primary-500 transition">{item}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400 flex items-center gap-1">
            &copy; {new Date().getFullYear()} TaskFlow. Made with <Heart size={12} className="text-red-400 fill-red-400" /> for productivity.
          </p>
          <div className="flex gap-4 text-xs text-slate-400">
            <a href="#" className="hover:text-primary-500 transition">Privacy</a>
            <a href="#" className="hover:text-primary-500 transition">Terms</a>
            <a href="#" className="hover:text-primary-500 transition">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
