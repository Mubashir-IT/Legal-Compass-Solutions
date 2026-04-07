import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface PracticeAreaCardProps {
  title: string;
  slug: string;
  shortDescription: string;
  icon: LucideIcon;
  index?: number;
}

export default function PracticeAreaCard({ title, slug, shortDescription, icon: Icon, index = 0 }: PracticeAreaCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link
        href={`/practice/${slug}`}
        className="group block h-full bg-white border border-[#0a1628]/8 p-8 hover:shadow-2xl hover:shadow-[#0a1628]/10 hover:-translate-y-1 transition-all duration-400 relative overflow-hidden"
        data-testid={`card-practice-${slug}`}
      >
        <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#c9a84c] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />

        <div className="w-12 h-12 bg-[#0a1628] flex items-center justify-center mb-6 group-hover:bg-[#c9a84c] transition-colors duration-300">
          <Icon className="w-5 h-5 text-[#c9a84c] group-hover:text-[#0a1628] transition-colors duration-300" />
        </div>

        <h3 className="font-serif text-xl text-[#0a1628] mb-3 group-hover:text-[#c9a84c] transition-colors">{title}</h3>

        <p className="text-[#0a1628]/50 text-sm leading-relaxed mb-6">
          {shortDescription}
        </p>

        <div className="flex items-center gap-2 text-[#c9a84c] text-sm font-medium group-hover:gap-3 transition-all">
          Learn More
          <ArrowRight className="w-4 h-4" />
        </div>
      </Link>
    </motion.div>
  );
}
