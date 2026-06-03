import { Hero } from '../components/landing/Hero';
import { Features } from '../components/landing/Features';
import { Testimonials } from '../components/landing/Testimonials';
import { Footer } from '../components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <header className="absolute top-0 left-0 right-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-xs">TF</div>
            <span className="font-bold text-lg text-slate-800 dark:text-white">TaskFlow</span>
          </div>
          <nav className="flex items-center gap-4">
            <a href="/login" className="text-sm text-slate-600 dark:text-slate-300 hover:text-primary-500 transition font-medium">Sign In</a>
            <a href="/login" className="text-sm px-4 py-2 rounded-xl bg-primary-500 text-white hover:bg-primary-600 transition font-medium">Get Started</a>
          </nav>
        </div>
      </header>
      <Hero />
      <Features />
      <Testimonials />
      <Footer />
    </div>
  );
}
