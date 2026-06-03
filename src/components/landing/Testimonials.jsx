import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  { name: 'Sarah Chen', role: 'Product Designer', content: 'TaskFlow transformed how I manage my daily workflow. The analytics feature is a game-changer.', rating: 5 },
  { name: 'Marcus Johnson', role: 'Software Engineer', content: 'Clean, fast, and beautiful. Finally a task manager that doesn\'t get in the way.', rating: 5 },
  { name: 'Elena Rodriguez', role: 'Marketing Lead', content: 'The priority sorting alone saves me hours every week. Highly recommend for any busy professional.', rating: 5 },
];

export function Testimonials() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">Loved by thousands</h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400">See what our users are saying about TaskFlow.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/50"
            >
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">&ldquo;{t.content}&rdquo;</p>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <p className="text-sm font-semibold text-slate-800 dark:text-white">{t.name}</p>
                <p className="text-xs text-slate-400">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
