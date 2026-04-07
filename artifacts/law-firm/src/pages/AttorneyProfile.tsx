import { useParams, Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import PageHero from '@/components/sections/PageHero';
import { attorneys } from '@/data/attorneys';
import { CheckCircle, GraduationCap, Mail, Phone } from 'lucide-react';
import ContactForm from '@/components/forms/ContactForm';

export default function AttorneyProfile() {
  const { slug } = useParams<{ slug: string }>();
  const attorney = attorneys.find((a) => a.slug === slug);

  if (!attorney) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f8f7f4]">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-[#0a1628] mb-4">Attorney Not Found</h1>
          <Button asChild className="rounded-none bg-[#c9a84c] text-[#0a1628]">
            <Link href="/attorneys">Back to Attorneys</Link>
          </Button>
        </div>
      </main>
    );
  }

  const initials = attorney.name.split(' ').map((n) => n[0]).join('');

  return (
    <main>
      <PageHero title={attorney.name} subtitle={`${attorney.role} — ${attorney.practiceArea}`} breadcrumb="Our Attorneys" />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex gap-8 mb-12 items-start"
              >
                <div className="w-24 h-24 bg-[#0a1628] flex items-center justify-center shrink-0">
                  <span className="font-serif text-3xl text-[#c9a84c]/40">{initials}</span>
                </div>
                <div>
                  <h2 className="font-serif text-3xl text-[#0a1628] mb-1">{attorney.name}</h2>
                  <p className="text-[#c9a84c] text-sm mb-1">{attorney.role}</p>
                  <p className="text-[#0a1628]/50 text-sm">{attorney.practiceArea}</p>
                  <div className="flex gap-4 mt-4">
                    <a href={`mailto:${attorney.email}`} className="flex items-center gap-2 text-[#0a1628]/50 hover:text-[#c9a84c] text-sm transition-colors" data-testid={`link-attorney-email-${attorney.slug}`}>
                      <Mail className="w-4 h-4" />
                      {attorney.email}
                    </a>
                    <a href={`tel:${attorney.phone}`} className="flex items-center gap-2 text-[#0a1628]/50 hover:text-[#c9a84c] text-sm transition-colors" data-testid={`link-attorney-phone-${attorney.slug}`}>
                      <Phone className="w-4 h-4" />
                      {attorney.phone}
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-10"
              >
                <h3 className="font-serif text-2xl text-[#0a1628] mb-4">Biography</h3>
                <p className="text-[#0a1628]/60 leading-relaxed">{attorney.bio}</p>
              </motion.div>

              <div className="grid sm:grid-cols-2 gap-10 mb-10">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <h3 className="font-serif text-xl text-[#0a1628] mb-4 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-[#c9a84c]" />
                    Specializations
                  </h3>
                  <ul className="space-y-2">
                    {attorney.specializations.map((s) => (
                      <li key={s} className="text-[#0a1628]/60 text-sm flex items-center gap-2">
                        <div className="w-1 h-1 bg-[#c9a84c] rounded-full" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                >
                  <h3 className="font-serif text-xl text-[#0a1628] mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-[#c9a84c]" />
                    Education
                  </h3>
                  <ul className="space-y-2">
                    {attorney.education.map((e) => (
                      <li key={e} className="text-[#0a1628]/60 text-sm flex items-start gap-2">
                        <div className="w-1 h-1 bg-[#c9a84c] rounded-full mt-2" />
                        {e}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <div className="bg-[#f8f7f4] p-8 sticky top-28">
                <h3 className="font-serif text-xl text-[#0a1628] mb-2">Contact {attorney.name.split(' ')[0]}</h3>
                <p className="text-[#0a1628]/50 text-sm mb-6">Send a direct message. All communications are confidential.</p>
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
