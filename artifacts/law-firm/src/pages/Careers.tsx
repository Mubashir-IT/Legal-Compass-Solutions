import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageHero from '@/components/sections/PageHero';
import { openPositions } from '@/data/careers';
import ApplicationForm from '@/components/forms/ApplicationForm';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, MapPin, Clock, Briefcase } from 'lucide-react';

export default function Careers() {
  const [selectedPosition, setSelectedPosition] = useState<typeof openPositions[0] | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <main>
      <PageHero
        title="Careers"
        subtitle="LexisGroup is always seeking exceptional legal and professional talent. Build your career at a firm that values excellence."
        breadcrumb="Join Us"
      />

      <section className="py-24 bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="h-px w-8 bg-[#c9a84c]" />
                <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Open Positions</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-serif text-4xl text-[#0a1628] mb-10"
              >
                Current Openings
              </motion.h2>

              <div className="space-y-4">
                {openPositions.map((position, i) => (
                  <motion.div
                    key={position.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white border border-[#0a1628]/8 overflow-hidden"
                    data-testid={`card-position-${position.id}`}
                  >
                    <button
                      onClick={() => setExpandedId(expandedId === position.id ? null : position.id)}
                      className="w-full text-left p-6 flex items-start justify-between gap-4 hover:bg-[#f8f7f4] transition-colors"
                      data-testid={`button-expand-position-${position.id}`}
                    >
                      <div>
                        <h3 className="font-serif text-lg text-[#0a1628] mb-2">{position.title}</h3>
                        <div className="flex flex-wrap gap-3">
                          <span className="flex items-center gap-1 text-[#0a1628]/50 text-xs">
                            <MapPin className="w-3 h-3" /> {position.location}
                          </span>
                          <span className="flex items-center gap-1 text-[#0a1628]/50 text-xs">
                            <Clock className="w-3 h-3" /> {position.type}
                          </span>
                          <span className="flex items-center gap-1 text-[#0a1628]/50 text-xs">
                            <Briefcase className="w-3 h-3" /> {position.experience}
                          </span>
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-[#0a1628]/40 transition-transform shrink-0 mt-1 ${
                          expandedId === position.id ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {expandedId === position.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 border-t border-[#0a1628]/6">
                            <p className="text-[#0a1628]/60 text-sm mt-4 mb-4 leading-relaxed">{position.description}</p>
                            <h4 className="font-semibold text-[#0a1628] text-sm mb-2">Requirements</h4>
                            <ul className="space-y-1 mb-4">
                              {position.requirements.map((req) => (
                                <li key={req} className="text-[#0a1628]/60 text-sm flex items-start gap-2">
                                  <div className="w-1 h-1 bg-[#c9a84c] rounded-full mt-2 shrink-0" />
                                  {req}
                                </li>
                              ))}
                            </ul>
                            <Button
                              onClick={() => setSelectedPosition(position)}
                              className="bg-[#c9a84c] hover:bg-[#b8963e] text-[#0a1628] font-semibold rounded-none text-sm"
                              data-testid={`button-apply-${position.id}`}
                            >
                              Apply for This Position
                            </Button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-4"
              >
                <div className="h-px w-8 bg-[#c9a84c]" />
                <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Application</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="font-serif text-4xl text-[#0a1628] mb-6"
              >
                Apply Now
              </motion.h2>
              <p className="text-[#0a1628]/50 text-sm mb-8 leading-relaxed">
                {selectedPosition
                  ? `Applying for: ${selectedPosition.title}`
                  : 'Select a position above or apply generally. We review all applications carefully.'}
              </p>
              <div className="bg-white p-8 border border-[#0a1628]/8">
                <ApplicationForm positionTitle={selectedPosition?.title} />
              </div>

              <div className="mt-8 bg-[#0a1628] p-6">
                <h4 className="text-white font-serif text-lg mb-3">Life at LexisGroup</h4>
                <ul className="space-y-2">
                  {[
                    'Competitive compensation and performance bonuses',
                    'Comprehensive health, dental, and vision benefits',
                    'Continuing legal education support',
                    'Structured mentorship program',
                    'Pro bono opportunities',
                    'Flexible work arrangements',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-white/50 text-sm">
                      <div className="w-1 h-1 bg-[#c9a84c] rounded-full shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
