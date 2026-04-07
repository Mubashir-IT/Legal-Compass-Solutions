import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { CheckCircle } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(7, 'Phone number is required'),
  position: z.string().min(2, 'Position is required'),
  coverLetter: z.string().min(50, 'Please write at least 50 characters'),
  linkedIn: z.string().url('Enter a valid LinkedIn URL').optional().or(z.literal('')),
});

type FormData = z.infer<typeof schema>;

interface ApplicationFormProps {
  positionTitle?: string;
}

export default function ApplicationForm({ positionTitle }: ApplicationFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      position: positionTitle || '',
      coverLetter: '',
      linkedIn: '',
    },
  });

  const onSubmit = (_data: FormData) => {
    setTimeout(() => setSubmitted(true), 500);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <CheckCircle className="w-16 h-16 text-[#c9a84c] mb-6" />
        <h3 className="font-serif text-2xl text-[#0a1628] mb-3">Application Submitted</h3>
        <p className="text-[#0a1628]/60 max-w-sm">
          Thank you for your interest in LexisGroup. Our hiring team will review your application and respond within two weeks.
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="form-application">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">Full Name *</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Your full name" className="rounded-none h-12" data-testid="input-app-name" />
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
                <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">Email *</FormLabel>
                <FormControl>
                  <Input {...field} type="email" placeholder="you@email.com" className="rounded-none h-12" data-testid="input-app-email" />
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
                <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">Phone *</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="(555) 000-0000" className="rounded-none h-12" data-testid="input-app-phone" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="position"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">Position *</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Position you are applying for" className="rounded-none h-12" data-testid="input-app-position" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="linkedIn"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">LinkedIn Profile</FormLabel>
              <FormControl>
                <Input {...field} placeholder="https://linkedin.com/in/yourprofile" className="rounded-none h-12" data-testid="input-app-linkedin" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="coverLetter"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-[#0a1628] text-xs tracking-[0.1em] uppercase font-semibold">Cover Letter *</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  placeholder="Tell us why you're the right fit for LexisGroup and this position..."
                  rows={7}
                  className="rounded-none resize-none"
                  data-testid="textarea-app-cover"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full bg-[#0a1628] hover:bg-[#162040] text-white rounded-none py-6 text-sm tracking-wider font-semibold"
          data-testid="button-app-submit"
        >
          Submit Application
        </Button>
      </form>
    </Form>
  );
}
