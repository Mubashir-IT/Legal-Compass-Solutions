import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Scale } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Practice Areas', href: '/practice-areas' },
  { label: 'Attorneys', href: '/attorneys' },
  { label: 'Case Results', href: '/case-results' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0a1628]/95 backdrop-blur-md shadow-2xl border-b border-white/5'
            : 'bg-transparent'
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3 group" data-testid="link-logo">
              <div className="w-10 h-10 rounded-full border-2 border-[#c9a84c] flex items-center justify-center group-hover:bg-[#c9a84c]/10 transition-colors">
                <Scale className="w-5 h-5 text-[#c9a84c]" />
              </div>
              <div>
                <span className="block text-white font-serif text-lg font-semibold tracking-wide leading-none">LexisGroup</span>
                <span className="block text-[#c9a84c] text-xs tracking-[0.2em] uppercase leading-none mt-0.5">Law Firm</span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1" data-testid="nav-desktop">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm tracking-wide transition-all duration-200 rounded-sm relative group ${
                    location === link.href
                      ? 'text-[#c9a84c]'
                      : 'text-white/80 hover:text-white'
                  }`}
                  data-testid={`link-nav-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                >
                  {link.label}
                  <span className={`absolute bottom-1 left-4 right-4 h-px bg-[#c9a84c] transition-transform duration-200 origin-left ${
                    location === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`} />
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <Link href="/contact">
                <Button
                  className="bg-[#c9a84c] hover:bg-[#b8963e] text-[#0a1628] font-semibold text-sm tracking-wider px-6 rounded-none transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a84c]/20 cursor-pointer"
                  data-testid="button-schedule-consultation"
                >
                  Schedule Consultation
                </Button>
              </Link>
            </div>

            <button
              className="lg:hidden text-white p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#0a1628] pt-20"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            data-testid="nav-mobile"
          >
            <div className="flex flex-col px-8 py-8 gap-2">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={`block py-4 text-2xl font-serif border-b border-white/10 transition-colors ${
                      location === link.href ? 'text-[#c9a84c]' : 'text-white hover:text-[#c9a84c]'
                    }`}
                    data-testid={`link-mobile-${link.label.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 + 0.1 }}
                className="mt-8"
              >
                <Link href="/contact" className="block w-full">
                  <Button
                    className="w-full bg-[#c9a84c] hover:bg-[#b8963e] text-[#0a1628] font-semibold text-sm tracking-wider rounded-none py-6 cursor-pointer"
                    data-testid="button-schedule-mobile"
                  >
                    Schedule Consultation
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
