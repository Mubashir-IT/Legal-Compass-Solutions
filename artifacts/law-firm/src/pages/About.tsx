import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import PageHero from '@/components/sections/PageHero';
import { CheckCircle } from 'lucide-react';

const timeline = [
  { year: '1985', event: 'LexisGroup founded in Midtown Manhattan by Thomas Lexis and Patricia Doyle.' },
  { year: '1994', event: 'Expanded to include Criminal Defense practice. First major federal acquittal achieved.' },
  { year: '2002', event: 'Recognized by the New York Bar Association as Litigation Firm of the Year.' },
  { year: '2010', event: 'Added Family Law and Property Law divisions. Firm grows to 40+ attorneys.' },
  { year: '2017', event: 'Achieved landmark $500M corporate settlement. Ranked Top 10 in New York.' },
  { year: '2024', event: 'Celebrating 40 years of uncompromising legal excellence and client service.' },
];

const values = [
  { title: 'Integrity Above All', desc: 'Every case, every client, every interaction is guided by our unwavering ethical standards.' },
  { title: 'Client-First Philosophy', desc: 'Your objectives drive our strategy. We serve your interests, not the convenience of settlement.' },
  { title: 'Absolute Discretion', desc: 'The matters entrusted to us remain confidential. Always. Without exception.' },
  { title: 'Results That Matter', desc: 'We measure success by outcomes, not by hours billed. Your victory is our standard.' },
  { title: 'Relentless Preparation', desc: 'We over-prepare for every case so that no detail is left to chance or opposition surprise.' },
  { title: 'Accessibility', desc: 'Our clients have direct access to their attorney — not just a paralegal or associate.' },
];

export default function About() {
  return (
    <main>
      <PageHero
        title="About LexisGroup"
        subtitle="Four decades of legal excellence built on integrity, expertise, and results that speak for themselves."
        breadcrumb="The Firm"
      />

      {/* Firm Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#c9a84c]" />
                <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Who We Are</span>
              </div>
              <h2 className="font-serif text-4xl text-[#0a1628] mb-6">A Firm Built for High-Stakes Matters</h2>
              <p className="text-[#0a1628]/60 leading-relaxed mb-4">
                LexisGroup was founded on a simple but demanding premise: that clients facing significant legal challenges deserve representation that matches the gravity of their situation. Not adequate counsel — exceptional counsel.
              </p>
              <p className="text-[#0a1628]/60 leading-relaxed mb-4">
                Today, our firm spans four major practice areas and serves a diverse clientele of corporations, executives, entrepreneurs, and prominent individuals across New York and beyond.
              </p>
              <p className="text-[#0a1628]/60 leading-relaxed">
                We are not the largest firm in New York. We are intentionally sized to ensure every client receives the focused attention their matter demands. We take fewer cases than we could, so that we can do more with each one.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              {[
                'Full-service firm with 40+ years of continuous practice',
                'Offices in New York, with national and international reach',
                'Recognized in Chambers USA, Legal 500, and Best Lawyers',
                'Pro bono commitment of 150+ hours annually per attorney',
                'Dedicated client service team available around the clock',
                'In-house translation services for international clients',
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center gap-3 py-4 border-b border-[#0a1628]/6"
                >
                  <CheckCircle className="w-5 h-5 text-[#c9a84c] shrink-0" />
                  <span className="text-[#0a1628]/70 text-sm">{item}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <div className="h-px w-8 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Our Foundation</span>
              <div className="h-px w-8 bg-[#c9a84c]" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl text-[#0a1628] mb-4"
            >
              Mission & Values
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-[#0a1628]/50"
            >
              These principles guide every case, every client relationship, and every decision we make.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 border border-[#0a1628]/6 group hover:border-[#c9a84c]/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-2 h-2 bg-[#c9a84c] mb-5" />
                <h3 className="font-serif text-xl text-[#0a1628] mb-3 group-hover:text-[#c9a84c]/80 transition-colors">{v.title}</h3>
                <p className="text-[#0a1628]/50 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="py-24 bg-[#0a1628]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-3 mb-4"
            >
              <div className="h-px w-8 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">History</span>
              <div className="h-px w-8 bg-[#c9a84c]" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-4xl text-white"
            >
              Four Decades of Excellence
            </motion.h2>
          </div>

          <div className="relative">
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-[#c9a84c]/20 transform md:-translate-x-1/2" />
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 mb-12 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="md:w-1/2 flex justify-center">
                  <div className="relative">
                    <div className="absolute left-0 md:left-auto md:right-0 md:translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#c9a84c] border-4 border-[#0a1628] hidden md:block" />
                    <div className="bg-[#111e35] border border-white/5 p-6 max-w-sm">
                      <span className="text-[#c9a84c] font-serif text-2xl font-bold">{item.year}</span>
                      <p className="text-white/60 text-sm mt-2 leading-relaxed">{item.event}</p>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-[#c9a84c]">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl lg:text-5xl text-[#0a1628] mb-4"
          >
            Why Choose LexisGroup
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[#0a1628]/60 text-lg mb-10"
          >
            When the stakes are highest, experience and trust are everything. LexisGroup delivers both.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button
              asChild
              size="lg"
              className="bg-[#0a1628] hover:bg-[#162040] text-white rounded-none px-10 py-6 font-semibold tracking-wider"
              data-testid="button-about-contact"
            >
              <Link href="/contact">Begin a Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
