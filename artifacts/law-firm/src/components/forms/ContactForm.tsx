import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  practiceArea: z.string().min(1, 'Please select a practice area'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', phone: '', practiceArea: '', message: '' },
  });

  const onSubmit = (_data: FormData) => {
    setTimeout(() => setSubmitted(true), 500);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="w-16 h-16 text-[#c9a84c] mb-6" />
        <h3 className="font-serif text-2xl text-[#0a1628] mb-3">Message Received</h3>
        <p className="text-[#0a1628]/60 max-w-sm">
          Thank you for reaching out. A member of our team will contact you within one business day.
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="form-contact">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">Full Name *</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="John Smith"
                    className="rounded-none border-[#0a1628]/15 focus:border-[#c9a84c] focus:ring-0 bg-white/50 h-12"
                    data-testid="input-contact-name"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">Email Address *</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="john@company.com"
                    className="rounded-none border-[#0a1628]/15 focus:border-[#c9a84c] focus:ring-0 bg-white/50 h-12"
                    data-testid="input-contact-email"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">Phone Number</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="(555) 000-0000"
                    className="rounded-none border-[#0a1628]/15 focus:border-[#c9a84c] focus:ring-0 bg-white/50 h-12"
                    data-testid="input-contact-phone"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="practiceArea"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">Practice Area *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger
                      className="rounded-none border-[#0a1628]/15 focus:border-[#c9a84c] focus:ring-0 bg-white/50 h-12"
                      data-testid="select-contact-practice"
                    >
                      <SelectValue placeholder="Select area..." />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="corporate-law">Corporate Law</SelectItem>
                    <SelectItem value="criminal-defense">Criminal Defense</SelectItem>
                    <SelectItem value="family-law">Family Law</SelectItem>
                    <SelectItem value="property-law">Property Law</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">Your Matter *</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Briefly describe your legal matter. All information is held in strict confidence."
                  rows={5}
                  className="rounded-none border-[#0a1628]/15 focus:border-[#c9a84c] focus:ring-0 bg-white/50 resize-none"
                  data-testid="textarea-contact-message"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={form.formState.isSubmitting}
          className="w-full bg-[#0a1628] hover:bg-[#162040] text-white rounded-none py-6 text-sm tracking-wider font-semibold transition-all duration-300"
          data-testid="button-contact-submit"
        >
          {form.formState.isSubmitting ? 'Sending...' : 'Send Message'}
        </Button>

        <p className="text-[#0a1628]/40 text-xs text-center">
          Attorney-client privilege applies. All communications are confidential.
        </p>
      </form>
    </Form>
  );
}
