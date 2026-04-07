import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface AttorneyCardProps {
  id: string;
  name: string;
  slug: string;
  role: string;
  practiceArea: string;
  index?: number;
}

export default function AttorneyCard({ name, slug, role, practiceArea, index = 0 }: AttorneyCardProps) {
  const initials = name.split(' ').map(n => n[0]).join('');

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link
        href={`/attorney/${slug}`}
        className="group block bg-[#0a1628] overflow-hidden hover:-translate-y-2 transition-all duration-400 hover:shadow-2xl hover:shadow-[#0a1628]/40"
        data-testid={`card-attorney-${slug}`}
      >
        <div className="aspect-[3/4] bg-[#111e35] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#c9a84c]/5 to-transparent" />
          <span className="font-serif text-7xl text-[#c9a84c]/20 select-none group-hover:text-[#c9a84c]/30 transition-colors duration-300">
            {initials}
          </span>
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0a1628] to-transparent" />
        </div>

        <div className="p-6">
          <p className="text-[#c9a84c] text-xs tracking-[0.2em] uppercase mb-1">{practiceArea}</p>
          <h3 className="font-serif text-xl text-white mb-1">{name}</h3>
          <p className="text-white/40 text-sm mb-4">{role}</p>
          <div className="flex items-center gap-2 text-[#c9a84c] text-sm font-medium group-hover:gap-3 transition-all">
            View Profile
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
