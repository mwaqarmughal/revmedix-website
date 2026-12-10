import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useEmailForm, v } from '@/lib/useEmailForm';
import { ErrorBanner, Field, Honeypot, PHI_NOTE, SubmitButton, SuccessPanel, invalidCls } from './FormKit';

const initial = { name: '', email: '', phone: '', organization: '', practice_type: '', message: '' };
const rules = {
  name: (x) => v.name(x),
  email: (x) => v.email(x),
  phone: (x) => v.phone(x),
  organization: (x) => v.text(x, { max: 160, label: 'Practice name' }),
  message: (x) => v.text(x, { required: true, min: 10, max: 2000, label: 'Your message' }),
};

export default function ContactForm() {
  const f = useEmailForm({ formName: 'contact', subject: 'New RevMedix website inquiry', initial, rules });
  const { errors } = f;

  if (f.status === 'success') {
    return (
      <SuccessPanel
        title="Request received"
        text="Thank you for reaching out. A RevMedix billing specialist will contact you within one business day to schedule your free consultation."
        again="Send another request"
        onReset={f.reset}
      />
    );
  }

  return (
    <form onSubmit={f.submit} noValidate className="relative rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Full name" required error={errors.name}>
          <Input {...f.bind('name')} maxLength={120} autoComplete="name" placeholder="Dr. Jordan Reyes" className={`h-11 bg-background ${invalidCls(errors.name)}`} />
        </Field>
        <Field id="contact-email" label="Work email" required error={errors.email}>
          <Input {...f.bind('email')} type="email" maxLength={254} autoComplete="email" placeholder="you@practice.com" className={`h-11 bg-background ${invalidCls(errors.email)}`} />
        </Field>
        <Field id="contact-phone" label="Phone" error={errors.phone}>
          <Input {...f.bind('phone')} type="tel" maxLength={25} autoComplete="tel" placeholder="(555) 123-4567" className={`h-11 bg-background ${invalidCls(errors.phone)}`} />
        </Field>
        <Field id="contact-organization" label="Practice / organization" error={errors.organization}>
          <Input {...f.bind('organization')} maxLength={160} autoComplete="organization" placeholder="Riverbend Counseling Group" className={`h-11 bg-background ${invalidCls(errors.organization)}`} />
        </Field>
        <Field id="contact-practice_type" label="Practice type" className="sm:col-span-2">
          <Select {...f.bindSelect('practice_type')}>
            <SelectTrigger {...f.triggerProps('practice_type')} className="h-11 bg-background">
              <SelectValue placeholder="Select your practice type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Solo provider / individual therapist">Solo provider / individual therapist</SelectItem>
              <SelectItem value="Small group practice">Small group practice</SelectItem>
              <SelectItem value="Clinic / outpatient program">Clinic / outpatient program</SelectItem>
              <SelectItem value="TMS / SPRAVATO program">TMS / SPRAVATO program</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field id="contact-message" label="How can we help?" required error={errors.message} hint={`${f.values.message.length}/2000. ${PHI_NOTE}`} className="sm:col-span-2">
          <Textarea {...f.bind('message')} maxLength={2000} rows={5} placeholder="Tell us about your practice, your current billing setup, and any challenges you're facing: denials, aging AR, credentialing, authorizations…" className={`bg-background ${invalidCls(errors.message)}`} />
        </Field>
      </div>
      <ErrorBanner message={f.serverError} />
      <SubmitButton submitting={f.status === 'submitting'}>Apply for Services: Free Audit</SubmitButton>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        No obligation. We respond within one business day and never share your information.
      </p>
    </form>
  );
}
