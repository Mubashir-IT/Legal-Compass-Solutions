import { Link } from 'wouter';
import { Scale, Phone, Mail, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#040d1a] text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="flex items-center gap-3 mb-6 group" data-testid="link-footer-logo">
              <div className="w-10 h-10 rounded-full border-2 border-[#c9a84c] flex items-center justify-center">
                <Scale className="w-5 h-5 text-[#c9a84c]" />
              </div>
              <div>
                <span className="block text-white font-serif text-lg font-semibold leading-none">LexisGroup</span>
                <span className="block text-[#c9a84c] text-xs tracking-[0.2em] uppercase leading-none mt-0.5">Law Firm</span>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              A full-service law firm committed to delivering exceptional results with discretion, integrity, and unmatched expertise.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Linkedin, href: '#', label: 'LinkedIn' },
                { icon: Twitter, href: '#', label: 'Twitter' },
                { icon: Facebook, href: '#', label: 'Facebook' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="w-9 h-9 border border-white/10 rounded-full flex items-center justify-center text-white/50 hover:text-[#c9a84c] hover:border-[#c9a84c]/50 transition-all duration-200"
                  aria-label={label}
                  data-testid={`link-social-${label.toLowerCase()}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold tracking-[0.1em] uppercase text-xs mb-6 pb-2 border-b border-[#c9a84c]/30">Practice Areas</h4>
            <ul className="space-y-3">
              {[
                { label: 'Corporate Law', href: '/practice/corporate-law' },
                { label: 'Criminal Defense', href: '/practice/criminal-law' },
                { label: 'Family Law', href: '/practice/family-law' },
                { label: 'Property Law', href: '/practice/property-law' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/50 hover:text-[#c9a84c] text-sm transition-colors" data-testid={`link-footer-${item.label.toLowerCase().replace(/\s/g, '-')}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold tracking-[0.1em] uppercase text-xs mb-6 pb-2 border-b border-[#c9a84c]/30">Our Attorneys</h4>
            <ul className="space-y-3">
              {[
                { label: 'John Doe', href: '/attorney/john-doe' },
                { label: 'Jane Smith', href: '/attorney/jane-smith' },
                { label: 'Robert Chen', href: '/attorney/robert-chen' },
                { label: 'Sarah Johnson', href: '/attorney/sarah-johnson' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-white/50 hover:text-[#c9a84c] text-sm transition-colors" data-testid={`link-footer-attorney-${item.label.toLowerCase().replace(/\s/g, '-')}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="text-white font-semibold tracking-[0.1em] uppercase text-xs mb-4 pb-2 border-b border-[#c9a84c]/30">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  { label: 'Case Results', href: '/case-results' },
                  { label: 'Careers', href: '/careers' },
                  { label: 'About Us', href: '/about' },
                ].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-white/50 hover:text-[#c9a84c] text-sm transition-colors" data-testid={`link-footer-quick-${item.label.toLowerCase().replace(/\s/g, '-')}`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold tracking-[0.1em] uppercase text-xs mb-6 pb-2 border-b border-[#c9a84c]/30">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#c9a84c] mt-0.5 shrink-0" />
                <span className="text-white/50 text-sm leading-relaxed">
                  1221 Avenue of the Americas<br />
                  New York, NY 10020
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#c9a84c] shrink-0" />
                <a href="tel:+15551234567" className="text-white/50 hover:text-[#c9a84c] text-sm transition-colors" data-testid="link-footer-phone">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#c9a84c] shrink-0" />
                <a href="mailto:contact@lexisgroup.com" className="text-white/50 hover:text-[#c9a84c] text-sm transition-colors" data-testid="link-footer-email">
                  contact@lexisgroup.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} LexisGroup Law Firm. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Disclaimer'].map((item) => (
              <a key={item} href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
