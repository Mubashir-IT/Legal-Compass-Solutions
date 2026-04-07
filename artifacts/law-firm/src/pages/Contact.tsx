import { motion } from 'framer-motion';
import PageHero from '@/components/sections/PageHero';
import ContactForm from '@/components/forms/ContactForm';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const officeInfo = [
  {
    icon: MapPin,
    label: 'Address',
    lines: ['1221 Avenue of the Americas', 'New York, NY 10020'],
  },
  {
    icon: Phone,
    label: 'Telephone',
    lines: ['(555) 123-4567', 'Toll-free: (800) 555-0100'],
  },
  {
    icon: Mail,
    label: 'Email',
    lines: ['contact@lexisgroup.com', 'newclients@lexisgroup.com'],
  },
  {
    icon: Clock,
    label: 'Hours',
    lines: ['Monday – Friday: 8:00 AM – 8:00 PM', 'Emergency: 24/7 for existing clients'],
  },
];

export default function Contact() {
  return (
    <main>
      <PageHero
        title="Contact LexisGroup"
        subtitle="Begin a confidential conversation with our team. We respond to all inquiries within one business day."
        breadcrumb="Get in Touch"
      />

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-[#c9a84c]" />
                <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Message Us</span>
              </div>
              <h2 className="font-serif text-4xl text-[#0a1628] mb-6">Send a Message</h2>
              <p className="text-[#0a1628]/50 mb-8 leading-relaxed">
                All communications with LexisGroup are treated with the highest degree of confidentiality. Your information will never be shared with third parties.
              </p>
              <ContactForm />
            </motion.div>

            <div>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-px w-8 bg-[#c9a84c]" />
                  <span className="text-[#c9a84c] text-xs tracking-[0.3em] uppercase">Find Us</span>
                </div>
                <h2 className="font-serif text-4xl text-[#0a1628] mb-8">Our Office</h2>

                <div className="space-y-6">
                  {officeInfo.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex gap-4"
                    >
                      <div className="w-10 h-10 bg-[#0a1628] flex items-center justify-center shrink-0">
                        <item.icon className="w-4 h-4 text-[#c9a84c]" />
                      </div>
                      <div>
                        <p className="text-[#0a1628] font-semibold text-sm mb-1">{item.label}</p>
                        {item.lines.map((line) => (
                          <p key={line} className="text-[#0a1628]/50 text-sm">{line}</p>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-none overflow-hidden border border-[#0a1628]/10"
              >
                <iframe
                  title="LexisGroup Location"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-74.0050%2C40.7530%2C-73.9780%2C40.7620&layer=mapnik&marker=40.7580%2C-73.9855"
                  width="100%"
                  height="300"
                  style={{ border: 0, display: 'block' }}
                  loading="lazy"
                  data-testid="iframe-map"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0a1628] py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl text-white mb-1">New Client Inquiries</h3>
              <p className="text-white/40 text-sm">First-time clients are always welcome. We will evaluate your matter promptly.</p>
            </div>
            <a
              href="tel:+15551234567"
              className="flex items-center gap-3 bg-[#c9a84c] hover:bg-[#b8963e] text-[#0a1628] font-semibold px-8 py-4 transition-colors text-sm tracking-wider"
              data-testid="link-phone-cta"
            >
              <Phone className="w-4 h-4" />
              (555) 123-4567
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
