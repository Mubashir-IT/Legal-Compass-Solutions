import { useState } from 'react';
import PageHero from '@/components/sections/PageHero';
import CaseResultCard from '@/components/cards/CaseResultCard';
import { caseResults } from '@/data/caseResults';
import { motion } from 'framer-motion';

const categories = ['All', 'Corporate Law', 'Criminal Defense', 'Family Law', 'Property Law'];

export default function CaseResults() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? caseResults
    : caseResults.filter((c) => c.category === activeCategory);

  return (
    <main>
      <PageHero
        title="Case Results"
        subtitle="A record of successful outcomes that reflects four decades of dedicated, results-driven advocacy."
        breadcrumb="Track Record"
      />

      <section className="py-24 bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-xs tracking-wider uppercase font-semibold transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-[#0a1628] text-white'
                    : 'bg-white border border-[#0a1628]/12 text-[#0a1628]/60 hover:border-[#0a1628]/30 hover:text-[#0a1628]'
                }`}
                data-testid={`button-filter-${cat.toLowerCase().replace(/\s/g, '-')}`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {filtered.map((result, i) => (
              <CaseResultCard key={result.id} {...result} index={i} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-[#0a1628]/40">No results found for this category.</p>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-white border border-[#0a1628]/8 p-8 text-center"
          >
            <p className="text-[#0a1628]/40 text-sm max-w-2xl mx-auto">
              Prior results do not guarantee a similar outcome. Each case is unique and must be evaluated on its own merits. The results listed represent significant outcomes in our practice.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
