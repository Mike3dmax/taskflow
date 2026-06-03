import { motion } from 'framer-motion';
import { BarChart3, Target, Moon, Smartphone, Zap, Shield } from 'lucide-react';

const features = [
  { icon: BarChart3, title: 'Smart Analytics', description: 'Beautiful charts and insights to track your productivity trends over time.', color: 'from-primary-500 to-primary-600' },
  { icon: Target, title: 'Priority Sorting', description: 'Focus on what matters with intelligent priority-based task organization.', color: 'from-emerald-500 to-emerald-600' },
  { icon: Moon, title: 'Dark Mode', description: 'Easy on the eyes with a beautifully crafted dark theme for night owls.', color: 'from-violet-500 to-violet-600' },
  { icon: Smartphone, title: 'Fully Responsive', description: 'Seamless experience across all your devices — desktop, tablet, and mobile.', color: 'from-blue-500 to-blue-600' },
  { icon: Zap, title: 'Lightning Fast', description: 'Blazing performance with instant updates and smooth animations.', color: 'from-amber-500 to-amber-600' },
  { icon: Shield, title: 'Private & Secure', description: 'Your data stays on your device. No servers, no tracking, complete privacy.', color: 'from-rose-500 to-rose-600' },
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Everything you need to stay organized</h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Built for individuals and teams who take productivity seriously.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-6 rounded-2xl border border-slate-200 dark:border-slate-700/50 hover:border-primary-200 dark:hover:border-primary-500/30 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300"
            >
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 shadow-lg`}>
                <f.icon size={20} className="text-white" />
              </div>
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
