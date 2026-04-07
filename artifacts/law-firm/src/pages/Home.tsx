import { useRef } from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, Users, Scale, Clock } from 'lucide-react';
import Hero from '@/components/sections/Hero';
import PracticeAreaCard from '@/components/cards/PracticeAreaCard';
import AttorneyCard from '@/components/cards/AttorneyCard';
import CaseResultCard from '@/components/cards/CaseResultCard';
import TestimonialCard from '@/components/cards/TestimonialCard';
import { practiceAreas } from '@/data/practiceAreas';
import { attorneys } from '@/data/attorneys';
import { caseResults } from '@/data/caseResults';
import { testimonials } from '@/data/testimonials';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Award, value: '40+', label: 'Years of Excellence' },
  { icon: Users, value: '2,000+', label: 'Cases Won' },
  { icon: Scale, value: '$2B+', label: 'In Settlements' },
  { icon: Clock, value: '24/7', label: 'Client Availability' },
];

export default function Home() {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!statsRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.stat-item', {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 80%',
        },
      });
    }, statsRef);
    return () => ctx.revert();
  }, []);

  return (
    <main>
      <Hero />

      {/* Stats Section */}
      <section className="bg-[#c9a84c] py-12" ref={statsRef}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item flex flex-col items-center text-center">
                <stat.icon className="w-6 h-6 text-[#0a1628]/60 mb-2" />
                <span className="font-serif text-4xl text-[#0a1628] font-bold">{stat.value}</span>
                <span className="text-[#0a1628]/60 text-xs tracking-[0.15em] uppercase mt-1">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-24 bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="h-px w-8 bg-[#c9a84c]" />
                <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Expertise</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-serif text-4xl lg:text-5xl text-[#0a1628]"
              >
                Practice Areas
              </motion.h2>
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Button
                asChild
                variant="outline"
                className="border-[#0a1628]/20 text-[#0a1628] hover:bg-[#0a1628] hover:text-white rounded-none mt-4 md:mt-0"
                data-testid="button-all-practice-areas"
              >
                <Link href="/practice-areas">
                  All Practice Areas <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {practiceAreas.map((area, i) => (
              <PracticeAreaCard key={area.id} {...area} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="h-px w-8 bg-[#c9a84c]" />
                <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">The Firm</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-serif text-4xl lg:text-5xl text-white mb-6"
              >
                A Legacy of Legal
                <br />
                <span className="text-[#c9a84c] italic">Excellence</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-white/50 leading-relaxed mb-6"
              >
                Founded in 1985, LexisGroup has built an unimpeachable reputation for results in the most demanding legal markets. We represent corporations, executives, and high-net-worth individuals who require counsel that matches their stakes.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-white/50 leading-relaxed mb-8"
              >
                Our attorneys are recognized as leaders in their fields — not just practitioners, but thought leaders who shape the cases that define the law.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Button
                  asChild
                  className="bg-[#c9a84c] hover:bg-[#b8963e] text-[#0a1628] font-semibold rounded-none px-8"
                  data-testid="button-about-learn-more"
                >
                  <Link href="/about">Learn More About Us</Link>
                </Button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { title: 'Integrity', desc: 'Unwavering ethical standards in every engagement' },
                { title: 'Precision', desc: 'Meticulous preparation and attention to every detail' },
                { title: 'Discretion', desc: 'Absolute confidentiality in all client matters' },
                { title: 'Results', desc: 'An unmatched record of favorable outcomes' },
              ].map((item) => (
                <div key={item.title} className="border border-white/8 p-6 hover:border-[#c9a84c]/30 transition-colors duration-300">
                  <h4 className="text-[#c9a84c] font-serif text-lg mb-2">{item.title}</h4>
                  <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Attorneys */}
      <section className="py-24 bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="h-px w-8 bg-[#c9a84c]" />
                <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">The Team</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-serif text-4xl lg:text-5xl text-[#0a1628]"
              >
                Our Attorneys
              </motion.h2>
            </div>
            <Button
              asChild
              variant="outline"
              className="border-[#0a1628]/20 text-[#0a1628] hover:bg-[#0a1628] hover:text-white rounded-none mt-4 md:mt-0"
              data-testid="button-all-attorneys"
            >
              <Link href="/attorneys">
                Meet All Attorneys <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {attorneys.map((attorney, i) => (
              <AttorneyCard key={attorney.id} {...attorney} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Case Results */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="h-px w-8 bg-[#c9a84c]" />
                <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Track Record</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-serif text-4xl lg:text-5xl text-[#0a1628]"
              >
                Case Results
              </motion.h2>
            </div>
            <Button
              asChild
              variant="outline"
              className="border-[#0a1628]/20 text-[#0a1628] hover:bg-[#0a1628] hover:text-white rounded-none mt-4 md:mt-0"
              data-testid="button-all-cases"
            >
              <Link href="/case-results">
                All Case Results <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseResults.map((result, i) => (
              <CaseResultCard key={result.id} {...result} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <div className="h-px w-8 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Testimonials</span>
              <div className="h-px w-8 bg-[#c9a84c]" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl lg:text-5xl text-white"
            >
              Client Confidence
            </motion.h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} {...t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#c9a84c]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl lg:text-5xl text-[#0a1628] mb-4"
          >
            Your Case Deserves
            <br />
            Our Best Counsel
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#0a1628]/60 mb-10 text-lg"
          >
            Schedule a confidential consultation and discover how LexisGroup can protect your interests.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              asChild
              size="lg"
              className="bg-[#0a1628] hover:bg-[#162040] text-white rounded-none px-10 py-6 text-base tracking-wider font-semibold"
              data-testid="button-cta-consultation"
            >
              <Link href="/contact">Schedule Consultation</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-[#0a1628]/30 text-[#0a1628] hover:bg-[#0a1628]/10 rounded-none px-10 py-6 text-base tracking-wider"
              data-testid="button-cta-attorneys"
            >
              <Link href="/attorneys">Meet Our Team</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
