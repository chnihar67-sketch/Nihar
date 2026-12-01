import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';
import { Mail, MapPin, GitBranch, Link2, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

const info = [
  { icon: Mail,      label: 'Email',    value: 'chnihar67@gmail.com',   href: 'mailto:chnihar67@gmail.com',                      accent: '#818CF8' },
  { icon: GitBranch, label: 'GitHub',   value: 'chnihar67-sketch',      href: 'https://github.com/chnihar67-sketch',              accent: '#A78BFA' },
  { icon: Link2,     label: 'LinkedIn', value: 'nihar-ch-819322389',    href: 'https://www.linkedin.com/in/nihar-ch-819322389',   accent: '#38BDF8' },
  { icon: MapPin,    label: 'Location', value: 'Shivamogga, Karnataka', href: null,                                              accent: '#34D399' },
];

export default function Contact() {
  const [ref, inView] = useInView(0.08);
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // loading | success

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Required';
    if (!form.email.trim())   e.email   = 'Required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.subject.trim()) e.subject = 'Required';
    if (!form.message.trim()) e.message = 'Required';
    return e;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(r => ({ ...r, [name]: '' }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');
    await new Promise(r => setTimeout(r, 1200));
    const mailto = `mailto:chnihar67@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
    window.location.href = mailto;
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inputStyle = hasErr => ({
    width: '100%',
    padding: '10px 14px',
    borderRadius: '8px',
    fontSize: '14px',
    background: '#11151D',
    border: `1px solid ${hasErr ? '#7F1D1D' : '#292E38'}`,
    color: '#F5F5F5',
    outline: 'none',
    transition: 'border-color 0.2s',
  });

  return (
    <section id="contact" className="section-padding" style={{ background: '#0B0D12' }}>
      <div className="container-custom" ref={ref}>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="section-label mb-4"
        >
          06 · Contact
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="mb-12"
        >
          <h2
            className="font-display font-bold"
            style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', color: '#F5F5F5', letterSpacing: '-0.025em' }}
          >
            Have an idea? Let's connect.
          </h2>
          <p className="text-sm mt-3 max-w-md" style={{ color: '#A1A1AA' }}>
            I'm always interested in connecting with developers, exploring new technologies, and collaborating on interesting projects.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">

          {/* ── Info panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col gap-3"
          >
            {info.map(({ icon: Icon, label, value, href, accent }) => (
              href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3 rounded-lg px-4 py-3.5 group"
                  style={{ background: '#151922', border: `1px solid ${accent}20`, textDecoration: 'none', transition: 'border-color 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = accent + '50'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = accent + '20'; }}
                >
                  <Icon size={15} style={{ color: accent, flexShrink: 0 }} />
                  <div className="min-w-0">
                    <p className="text-xs" style={{ color: '#6B7280' }}>{label}</p>
                    <p className="text-sm font-medium truncate" style={{ color: '#F5F5F5' }}>{value}</p>
                  </div>
                </a>
              ) : (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-lg px-4 py-3.5"
                  style={{ background: '#151922', border: `1px solid ${accent}15` }}
                >
                  <Icon size={15} style={{ color: accent, flexShrink: 0 }} />
                  <div className="min-w-0">
                    <p className="text-xs" style={{ color: '#6B7280' }}>{label}</p>
                    <p className="text-sm font-medium truncate" style={{ color: '#F5F5F5' }}>{value}</p>
                  </div>
                </div>
              )
            ))}
          </motion.div>

          {/* ── Contact form ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl p-6 sm:p-8 flex flex-col gap-5"
              style={{ background: '#151922', border: '1px solid #292E38' }}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: '#6B7280' }}>
                    Name <span style={{ color: '#8B9DC3' }}>*</span>
                  </label>
                  <input
                    type="text" name="name" value={form.name}
                    onChange={handleChange} placeholder="Your name"
                    style={inputStyle(!!errors.name)}
    onFocus={e => { e.target.style.borderColor = errors.name ? '#7F1D1D' : '#6C63FF55'; }}
                    onBlur={e  => { e.target.style.borderColor = errors.name ? '#7F1D1D' : '#292E38'; }}
                  />
                  {errors.name && <p className="text-xs mt-1 flex items-center gap-1" style={{ color: '#F87171' }}><AlertCircle size={10} />{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs mb-1.5" style={{ color: '#6B7280' }}>
                    Email <span style={{ color: '#8B9DC3' }}>*</span>
                  </label>
                  <input
                    type="email" name="email" value={form.email}
                    onChange={handleChange} placeholder="hello@example.com"
                    style={inputStyle(!!errors.email)}
                    onFocus={e => { e.target.style.borderColor = errors.email ? '#7F1D1D' : '#3a4455'; }}
                    onBlur={e  => { e.target.style.borderColor = errors.email ? '#7F1D1D' : '#292E38'; }}
                  />
                  {errors.email && <p className="text-xs mt-1 flex items-center gap-1" style={{ color: '#F87171' }}><AlertCircle size={10} />{errors.email}</p>}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="block text-xs mb-1.5" style={{ color: '#6B7280' }}>
                  Subject <span style={{ color: '#8B9DC3' }}>*</span>
                </label>
                <input
                  type="text" name="subject" value={form.subject}
                  onChange={handleChange} placeholder="Let's collaborate"
                  style={inputStyle(!!errors.subject)}
                  onFocus={e => { e.target.style.borderColor = errors.subject ? '#7F1D1D' : '#3a4455'; }}
                  onBlur={e  => { e.target.style.borderColor = errors.subject ? '#7F1D1D' : '#292E38'; }}
                />
                {errors.subject && <p className="text-xs mt-1 flex items-center gap-1" style={{ color: '#F87171' }}><AlertCircle size={10} />{errors.subject}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs mb-1.5" style={{ color: '#6B7280' }}>
                  Message <span style={{ color: '#8B9DC3' }}>*</span>
                </label>
                <textarea
                  name="message" value={form.message}
                  onChange={handleChange} rows={5}
                  placeholder="Tell me about your idea..."
                  style={{ ...inputStyle(!!errors.message), resize: 'none' }}
                  onFocus={e => { e.target.style.borderColor = errors.message ? '#7F1D1D' : '#3a4455'; }}
                  onBlur={e  => { e.target.style.borderColor = errors.message ? '#7F1D1D' : '#292E38'; }}
                />
                {errors.message && <p className="text-xs mt-1 flex items-center gap-1" style={{ color: '#F87171' }}><AlertCircle size={10} />{errors.message}</p>}
              </div>

              {/* Success */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm"
                  style={{ background: '#052e16', border: '1px solid #166534', color: '#86efac' }}
                >
                  <CheckCircle2 size={14} />
                  Your email client should have opened — looking forward to connecting!
                </motion.div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary self-start"
              >
                {status === 'loading'
                  ? <><Loader2 size={14} className="animate-spin" />Sending…</>
                  : <><Send size={14} />Send Message</>
                }
              </button>

              <p className="text-xs" style={{ color: '#3A3D45' }}>
                Clicking Send opens your default email client with the message pre-filled.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
