import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface CaseResultCardProps {
  id: string;
  title: string;
  slug: string;
  category: string;
  summary: string;
  result: string;
  year: string;
  index?: number;
}

export default function CaseResultCard({ title, slug, category, summary, result, year, index = 0 }: CaseResultCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link
        href={`/case/${slug}`}
        className="group block bg-white border border-[#0a1628]/8 p-8 hover:shadow-xl hover:shadow-[#0a1628]/8 hover:-translate-y-1 transition-all duration-300 h-full relative overflow-hidden"
        data-testid={`card-case-${slug}`}
      >
          <div className="absolute top-0 left-0 w-0.5 h-full bg-[#c9a84c] scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-top" />

          <div className="flex items-start justify-between mb-4">
            <Badge variant="outline" className="text-xs border-[#c9a84c]/40 text-[#c9a84c] bg-[#c9a84c]/5 rounded-none">
              {category}
            </Badge>
            <span className="text-[#0a1628]/30 text-xs">{year}</span>
          </div>

          <h3 className="font-serif text-xl text-[#0a1628] mb-3 group-hover:text-[#c9a84c]/80 transition-colors leading-snug">
            {title}
          </h3>

          <p className="text-[#0a1628]/50 text-sm leading-relaxed mb-6">
            {summary}
          </p>

          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
            <span className="text-[#0a1628] text-sm font-semibold">{result}</span>
          </div>

          <div className="flex items-center gap-2 text-[#c9a84c] text-sm font-medium group-hover:gap-3 transition-all">
            Read More
            <ArrowRight className="w-4 h-4" />
          </div>
      </Link>
    </motion.div>
  );
}
