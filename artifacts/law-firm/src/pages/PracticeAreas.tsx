import PageHero from '@/components/sections/PageHero';
import PracticeAreaCard from '@/components/cards/PracticeAreaCard';
import { practiceAreas } from '@/data/practiceAreas';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function PracticeAreas() {
  return (
    <main>
      <PageHero
        title="Practice Areas"
        subtitle="Comprehensive legal expertise across the matters that define careers, protect assets, and shape futures."
        breadcrumb="Expertise"
      />

      <section className="py-24 bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
            {practiceAreas.map((area, i) => (
              <PracticeAreaCard key={area.id} {...area} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a1628] p-12 text-center"
          >
            <h3 className="font-serif text-3xl text-white mb-4">Need Guidance on Your Matter?</h3>
            <p className="text-white/50 mb-8 max-w-xl mx-auto">
              Not sure which practice area applies to your situation? Our intake team will direct you to the right attorney.
            </p>
            <Button
              asChild
              className="bg-[#c9a84c] hover:bg-[#b8963e] text-[#0a1628] font-semibold rounded-none px-8"
              data-testid="button-practice-contact"
            >
              <Link href="/contact">Contact Us Today</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
