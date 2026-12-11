import { useRef, useState } from 'react';

/* ---------- validators: each returns an error string, or '' when valid ---------- */
const NAME_RE = /^[\p{L}][\p{L}\p{M}\s.'’-]{1,119}$/u;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const v = {
  name: (x) => {
    const s = (x || '').trim();
    if (!s) return 'Please enter your full name.';
    if (!NAME_RE.test(s)) return 'Please use letters only (2 to 120 characters).';
    return '';
  },
  email: (x) => {
    const s = (x || '').trim();
    if (!s) return 'Please enter your email address.';
    if (s.length > 254 || !EMAIL_RE.test(s)) return 'Please enter a valid email, like you@practice.com.';
    return '';
  },
  phone: (x, { required = false } = {}) => {
    const s = (x || '').trim();
    if (!s) return required ? 'Please enter a phone number.' : '';
    if (!/^[+()\-.\s\d]{7,25}$/.test(s)) return 'Use digits only, for example (555) 123-4567.';
    const digits = s.replace(/\D/g, '').length;
    if (digits < 10 || digits > 15) return 'Please enter a phone number with 10 to 15 digits.';
    return '';
  },
  text: (x, { required = false, min = 0, max = 160, label = 'This field' } = {}) => {
    const s = (x || '').trim();
    if (!s) return required ? `${label} is required.` : '';
    if (s.length < min) return `${label} must be at least ${min} characters.`;
    if (s.length > max) return `${label} must be ${max} characters or fewer.`;
    return '';
  },
  choice: (x, label) => (x ? '' : `Please select ${label}.`),
  url: (x) => {
    const s = (x || '').trim();
    if (!s) return '';
    try {
      const u = new URL(s);
      return u.protocol === 'http:' || u.protocol === 'https:' ? '' : 'Link must start with https://';
    } catch {
      return 'Please enter a full link, like https://linkedin.com/in/yourname';
    }
  },
};

/* ---------- sends the form to your inbox through Web3Forms ---------- */
async function sendToEmail(fields, subject) {
  const key = import.meta.env.VITE_WEB3FORMS_KEY;
  if (!key) {
    throw new Error('This form is not connected yet. Please email info@revmedixsolutions.com or call (786) 869-6569.');
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 20000);
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: key,
        subject,
        from_name: 'RevMedix website',
        botcheck: '',
        page_url: window.location.href,
        submitted_at: new Date().toISOString(),
        ...fields,
      }),
      signal: ctrl.signal,
    });
    let data = {};
    try { data = await res.json(); } catch { /* non-JSON response */ }
    if (!res.ok || !data.success) {
      throw new Error((data.message || 'We could not send your message.') + ' If this keeps happening, email info@revmedixsolutions.com.');
    }
  } catch (err) {
    if (err.name === 'AbortError') throw new Error('The request timed out. Please check your connection and try again.');
    if (err instanceof TypeError) throw new Error('Network problem. Please check your connection and try again.');
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

/* ---------- hook: state, validation, spam protection, submit ---------- */
export function useEmailForm({ formName, subject, initial, rules, minSeconds = 2, cooldownSeconds = 30 }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const openedAt = useRef(Date.now());

  const check = (name, val, all) => (rules[name] ? rules[name](val, all) : '');

  const set = (name, val) => {
    const next = { ...values, [name]: val };
    setValues(next);
    if (touched[name]) setErrors((e) => ({ ...e, [name]: check(name, val, next) }));
  };
  const blur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors((e) => ({ ...e, [name]: check(name, values[name], values) }));
  };

  const bind = (name) => ({
    id: `${formName}-${name}`,
    name,
    value: values[name],
    onChange: (e) => set(name, e.target.value),
    onBlur: () => blur(name),
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${formName}-${name}-err` : undefined,
  });
  const bindSelect = (name) => ({
    value: values[name],
    onValueChange: (val) => {
      set(name, val);
      setTouched((t) => ({ ...t, [name]: true }));
      setErrors((e) => ({ ...e, [name]: check(name, val, { ...values, [name]: val }) }));
    },
  });
  const triggerProps = (name) => ({
    id: `${formName}-${name}`,
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${formName}-${name}-err` : undefined,
  });

  const submit = async (event) => {
    event.preventDefault();
    if (status === 'submitting') return;

    const nextErrors = {};
    Object.keys(rules).forEach((n) => {
      const m = check(n, values[n], values);
      if (m) nextErrors[n] = m;
    });
    setErrors(nextErrors);
    setTouched(Object.fromEntries(Object.keys(rules).map((n) => [n, true])));
    const firstBad = Object.keys(rules).find((n) => nextErrors[n]);
    if (firstBad) {
      document.getElementById(`${formName}-${firstBad}`)?.focus();
      setStatus('idle');
      setServerError('');
      return;
    }

    // Spam trap 1: hidden field that humans never see. Bots fill it in.
    const trap = new FormData(event.currentTarget).get('company_website');
    // Spam trap 2: humans cannot complete a form in under a couple of seconds.
    const tooFast = Date.now() - openedAt.current < minSeconds * 1000;
    if (trap || tooFast) {
      if (trap) { setStatus('success'); return; }
      setStatus('error');
      setServerError('That was very quick. Please check your details and press send again.');
      openedAt.current = Date.now() - minSeconds * 1000;
      return;
    }

    // Cooldown so one visitor cannot flood the inbox.
    const lastKey = `rvx_last_${formName}`;
    try {
      const last = Number(sessionStorage.getItem(lastKey) || 0);
      const wait = Math.ceil((cooldownSeconds * 1000 - (Date.now() - last)) / 1000);
      if (last && wait > 0) {
        setStatus('error');
        setServerError(`We already received your message. Please wait ${wait} seconds before sending another.`);
        return;
      }
    } catch { /* storage unavailable */ }

    setStatus('submitting');
    setServerError('');
    try {
      const clean = Object.fromEntries(Object.entries(values).map(([k, val]) => [k, typeof val === 'string' ? val.trim() : val]));
      await sendToEmail(clean, subject);
      try { sessionStorage.setItem(lastKey, String(Date.now())); } catch { /* ignore */ }
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setServerError(err.message);
    }
  };

  const reset = () => {
    setValues(initial); setErrors({}); setTouched({}); setStatus('idle'); setServerError('');
    openedAt.current = Date.now();
  };

  return { values, errors, status, serverError, set, bind, bindSelect, triggerProps, submit, reset };
}
