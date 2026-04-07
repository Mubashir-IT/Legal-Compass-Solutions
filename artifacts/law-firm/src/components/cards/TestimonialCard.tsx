import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

interface TestimonialCardProps {
  name: string;
  title: string;
  quote: string;
  rating: number;
  index?: number;
}

export default function TestimonialCard({ name, title, quote, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="bg-[#111e35] p-8 relative group hover:bg-[#162040] transition-colors duration-300"
    >
      <Quote className="absolute top-6 right-6 w-8 h-8 text-[#c9a84c]/15 group-hover:text-[#c9a84c]/25 transition-colors" />
      <div className="flex gap-1 mb-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="w-1 h-1 rounded-full bg-[#c9a84c]" />
        ))}
      </div>
      <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
        "{quote}"
      </p>
      <div>
        <p className="text-white font-semibold text-sm">{name}</p>
        <p className="text-[#c9a84c] text-xs mt-0.5">{title}</p>
      </div>
    </motion.div>
  );
}
