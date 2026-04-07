import PageHero from '@/components/sections/PageHero';
import AttorneyCard from '@/components/cards/AttorneyCard';
import { attorneys } from '@/data/attorneys';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function Attorneys() {
  return (
    <main>
      <PageHero
        title="Our Attorneys"
        subtitle="Exceptional legal minds. Proven advocates. Leaders in their respective fields."
        breadcrumb="The Team"
      />

      <section className="py-24 bg-[#f8f7f4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {attorneys.map((attorney, i) => (
              <AttorneyCard key={attorney.id} {...attorney} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#0a1628] p-12 text-center"
          >
            <p className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase mb-4">Join Our Team</p>
            <h3 className="font-serif text-3xl text-white mb-4">We Are Always Seeking Exceptional Legal Talent</h3>
            <p className="text-white/50 mb-8 max-w-xl mx-auto">
              LexisGroup is a place where top legal professionals build distinguished careers. Explore our open positions.
            </p>
            <Button
              asChild
              className="bg-[#c9a84c] hover:bg-[#b8963e] text-[#0a1628] font-semibold rounded-none px-8"
              data-testid="button-attorneys-careers"
            >
              <Link href="/careers">View Open Positions</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
