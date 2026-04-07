import { useParams, Link } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import PageHero from '@/components/sections/PageHero';
import { caseResults } from '@/data/caseResults';
import { CheckCircle, ArrowLeft } from 'lucide-react';

export default function CaseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const caseResult = caseResults.find((c) => c.slug === slug);

  if (!caseResult) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f8f7f4]">
        <div className="text-center">
          <h1 className="font-serif text-4xl text-[#0a1628] mb-4">Case Not Found</h1>
          <Button asChild className="rounded-none bg-[#c9a84c] text-[#0a1628]">
            <Link href="/case-results">Back to Case Results</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main>
      <PageHero title={caseResult.title} breadcrumb="Case Results" />

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/case-results"
              className="flex items-center gap-2 text-[#0a1628]/50 hover:text-[#c9a84c] text-sm mb-10 transition-colors"
              data-testid="link-back-cases"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Case Results
            </Link>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <Badge variant="outline" className="border-[#c9a84c]/40 text-[#c9a84c] bg-[#c9a84c]/5 rounded-none">
                {caseResult.category}
              </Badge>
              <span className="text-[#0a1628]/30 text-sm">{caseResult.year}</span>
            </div>

            <div className="flex items-center gap-3 bg-green-50 border border-green-200 p-4 mb-10">
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
              <div>
                <p className="text-green-800 font-semibold text-sm">Outcome</p>
                <p className="text-green-700 text-sm">{caseResult.result}</p>
              </div>
            </div>

            <h2 className="font-serif text-2xl text-[#0a1628] mb-4">Case Overview</h2>
            <p className="text-[#0a1628]/60 leading-relaxed mb-6">{caseResult.description}</p>
            <p className="text-[#0a1628]/60 leading-relaxed mb-6">
              This matter required our team to apply years of domain expertise, strategic preparation, and creative legal thinking to achieve a result that protected our client's interests at every stage of the proceedings.
            </p>
            <p className="text-[#0a1628]/60 leading-relaxed">
              LexisGroup's commitment to thorough preparation and client advocacy was central to this outcome. We approached this case with the same intensity and focus we bring to every engagement — regardless of scale.
            </p>

            <div className="mt-12 border-t border-[#0a1628]/8 pt-10">
              <p className="text-[#0a1628]/40 text-xs mb-8">
                Prior results do not guarantee similar outcomes. Case details have been generalized to protect client confidentiality.
              </p>
              <Button
                asChild
                className="bg-[#0a1628] hover:bg-[#162040] text-white rounded-none px-8"
                data-testid="button-case-contact"
              >
                <Link href="/contact">Discuss Your Matter</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
