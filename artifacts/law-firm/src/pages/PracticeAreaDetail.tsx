import { useParams, Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import PageHero from '@/components/sections/PageHero';
import { practiceAreas } from '@/data/practiceAreas';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { attorneys } from '@/data/attorneys';
import AttorneyCard from '@/components/cards/AttorneyCard';

export default function PracticeAreaDetail() {
  const { slug } = useParams<{ slug: string }>();
  const area = practiceAreas.find((a) => a.slug === slug);

  if (!area) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f8f7f4]">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-[#0a1628] mb-4">Practice Area Not Found</h1>
          <Button asChild className="rounded-none bg-[#c9a84c] text-[#0a1628]">
            <Link href="/practice-areas">Back to Practice Areas</Link>
          </Button>
        </div>
      </main>
    );
  }

  const relatedAttorneys = attorneys.filter(
    (a) => a.practiceArea.toLowerCase().includes(area.title.split(' ')[0].toLowerCase()) ||
      a.practiceArea.toLowerCase().includes(area.slug.split('-')[0])
  );
  const displayAttorneys = relatedAttorneys.length > 0 ? relatedAttorneys : attorneys.slice(0, 2);

  return (
    <main>
      <PageHero
        title={area.title}
        subtitle={area.shortDescription}
        breadcrumb="Practice Areas"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-px w-8 bg-[#c9a84c]" />
                  <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Overview</span>
                </div>
                <h2 className="font-serif text-3xl text-[#0a1628] mb-6">Our Approach</h2>
                <p className="text-[#0a1628]/60 leading-relaxed mb-4">{area.description}</p>
                <p className="text-[#0a1628]/60 leading-relaxed">
                  Our attorneys in this practice are recognized leaders who bring strategic insight, deep expertise, and a relentless work ethic to every engagement. We understand the stakes — and we prepare accordingly.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="mt-12"
              >
                <h3 className="font-serif text-2xl text-[#0a1628] mb-6">What We Handle</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {area.services.map((service) => (
                    <div key={service} className="flex items-center gap-3 py-3 border-b border-[#0a1628]/6">
                      <CheckCircle className="w-4 h-4 text-[#c9a84c] shrink-0" />
                      <span className="text-[#0a1628]/70 text-sm">{service}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="bg-[#0a1628] p-8 sticky top-28">
                <h3 className="font-serif text-xl text-white mb-4">Ready to Discuss Your Matter?</h3>
                <p className="text-white/50 text-sm mb-6 leading-relaxed">
                  Our {area.title} team is ready to provide a confidential consultation on your situation.
                </p>
                <Button
                  asChild
                  className="w-full bg-[#c9a84c] hover:bg-[#b8963e] text-[#0a1628] font-semibold rounded-none mb-3"
                  data-testid="button-practice-schedule"
                >
                  <Link href="/contact">Schedule a Consultation</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-white/20 text-white hover:bg-white/5 rounded-none"
                  data-testid="button-practice-attorneys"
                >
                  <Link href="/attorneys">
                    Meet Our Attorneys <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {displayAttorneys.length > 0 && (
        <section className="py-24 bg-[#f8f7f4]">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-10">
              <div className="h-px w-8 bg-[#c9a84c]" />
              <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">The Team</span>
            </div>
            <h2 className="font-serif text-3xl text-[#0a1628] mb-10">Related Attorneys</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {displayAttorneys.map((attorney, i) => (
                <AttorneyCard key={attorney.id} {...attorney} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
