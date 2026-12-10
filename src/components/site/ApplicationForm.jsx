import React, { useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useEmailForm, v } from '@/lib/useEmailForm';
import { ErrorBanner, Field, Honeypot, SubmitButton, SuccessPanel, invalidCls } from './FormKit';

const rules = {
  name: (x) => v.name(x),
  email: (x) => v.email(x),
  phone: (x) => v.phone(x, { required: true }),
  role: (x) => v.choice(x, 'a role'),
  experience: (x) => v.choice(x, 'your experience'),
  linkedin: (x) => v.url(x),
  resume_link: (x) => v.url(x),
  message: (x) => v.text(x, { required: true, min: 20, max: 2000, label: 'Your note' }),
};

export default function ApplicationForm({ roles, selectedRole, onRoleChange }) {
  const initial = { name: '', email: '', phone: '', role: selectedRole || '', experience: '', linkedin: '', resume_link: '', message: '' };
  const f = useEmailForm({ formName: 'apply', subject: 'New job application from the RevMedix website', initial, rules });
  const { errors } = f;
  const roleProps = f.bindSelect('role');
  // Keep the dropdown in sync when a visitor clicks "Apply" on a role card.
  useEffect(() => { if (selectedRole) f.set('role', selectedRole); }, [selectedRole]); // eslint-disable-line react-hooks/exhaustive-deps
  const roleValue = f.values.role;

  if (f.status === 'success') {
    return (
      <SuccessPanel
        title="Application received"
        text="Thank you for applying. Our team reviews every application and will contact you if your background is a fit."
        again="Submit another application"
        onReset={f.reset}
      />
    );
  }

  return (
    <form onSubmit={f.submit} noValidate className="relative rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="apply-name" label="Full name" required error={errors.name}>
          <Input {...f.bind('name')} maxLength={120} autoComplete="name" className={`h-11 bg-background ${invalidCls(errors.name)}`} />
        </Field>
        <Field id="apply-email" label="Email" required error={errors.email}>
          <Input {...f.bind('email')} type="email" maxLength={254} autoComplete="email" className={`h-11 bg-background ${invalidCls(errors.email)}`} />
        </Field>
        <Field id="apply-phone" label="Phone" required error={errors.phone}>
          <Input {...f.bind('phone')} type="tel" maxLength={25} autoComplete="tel" placeholder="+1 555 123 4567" className={`h-11 bg-background ${invalidCls(errors.phone)}`} />
        </Field>
        <Field id="apply-role" label="Role" required error={errors.role}>
          <Select value={roleValue} onValueChange={(val) => { roleProps.onValueChange(val); onRoleChange?.(val); }}>
            <SelectTrigger {...f.triggerProps('role')} className="h-11 bg-background">
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
              {roles.map((r) => (<SelectItem key={r} value={r}>{r}</SelectItem>))}
              <SelectItem value="General application">General application</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field id="apply-experience" label="Years of experience" required error={errors.experience} className="sm:col-span-2">
          <Select {...f.bindSelect('experience')}>
            <SelectTrigger {...f.triggerProps('experience')} className="h-11 bg-background">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Less than 1 year">Less than 1 year</SelectItem>
              <SelectItem value="1 to 2 years">1 to 2 years</SelectItem>
              <SelectItem value="3 to 5 years">3 to 5 years</SelectItem>
              <SelectItem value="6+ years">6+ years</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field id="apply-linkedin" label="LinkedIn profile" error={errors.linkedin} hint="Optional. Full link starting with https://">
          <Input {...f.bind('linkedin')} type="url" maxLength={300} className={`h-11 bg-background ${invalidCls(errors.linkedin)}`} />
        </Field>
        <Field id="apply-resume_link" label="Resume link" error={errors.resume_link} hint="Optional. Share a Google Drive or Dropbox link set to 'anyone with the link can view'.">
          <Input {...f.bind('resume_link')} type="url" maxLength={500} className={`h-11 bg-background ${invalidCls(errors.resume_link)}`} />
        </Field>
        <Field id="apply-message" label="Tell us about yourself" required error={errors.message} hint={`${f.values.message.length}/2000`} className="sm:col-span-2">
          <Textarea {...f.bind('message')} maxLength={2000} rows={5} placeholder="Your background and why you want to work with RevMedix." className={`bg-background ${invalidCls(errors.message)}`} />
        </Field>
      </div>
      <ErrorBanner message={f.serverError} />
      <SubmitButton submitting={f.status === 'submitting'}>Submit application</SubmitButton>
    </form>
  );
}
