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
  const [status, setStatus] = useState(null);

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
    window.location.href = `mailto:chnihar67@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`From: ${form.name} (${form.email})\n\n${form.message}`)}`;
    setStatus('success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inp = (hasErr) => ({
    width: '100%', padding: '12px 14px', borderRadius: 10, fontSize: 14,
    background: 'rgba(255,255,255,0.03)', color: 'var(--color-fg)',
    border: `1px solid ${hasErr ? '#7F1D1D' : '#1e2828'}`, outline: 'none',
    transition: 'border-color 0.2s', fontFamily: 'Inter, sans-serif',
  });

  return (
    <section id="contact" style={{ background: 'var(--color-bg)', padding: 'clamp(5rem,8vh,7rem) 0' }}>
      <div className="container-custom" ref={ref}>

        {/* Header — template CTA style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: '3.5rem' }}
        >
          <span className="section-label">06 · Contact</span>
          <h2 style={{
            fontFamily: 'Space Grotesk', fontWeight: 700, margin: '0.75rem 0 0.75rem',
            fontSize: 'clamp(2.2rem,5vw,3.5rem)', color: '#fff', letterSpacing: '-0.035em', lineHeight: 1.1,
          }}>
            Have an idea?{' '}
            <span style={{ color: 'var(--color-accent-violet)' }}>Let's connect.</span>
          </h2>
          <p style={{ margin: 0, fontSize: 14, color: 'var(--color-muted)', maxWidth: 480 }}>
            I'm always interested in connecting with developers, exploring new technologies, and collaborating on interesting projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5" style={{ gap: 'clamp(2rem,4vw,4rem)' }}>

          {/* Info panel */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            {info.map(({ icon: Icon, label, value, href, accent }) => (
              href ? (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '12px 14px', borderRadius: 14, textDecoration: 'none',
                    background: 'var(--color-card)', border: `1px solid ${accent}18`, transition: 'border-color 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = accent + '45'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = accent + '18'; }}
                >
                  <Icon size={15} style={{ color: accent, flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: 10, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</p>
                    <p style={{ margin: '1px 0 0', fontSize: 12, fontWeight: 500, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value}</p>
                  </div>
                </a>
              ) : (
                <div key={label} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '12px 14px', borderRadius: 14,
                  background: 'var(--color-card)', border: `1px solid ${accent}12`,
                }}>
                  <Icon size={15} style={{ color: accent, flexShrink: 0 }} />
                  <div>
                    <p style={{ margin: 0, fontSize: 10, color: 'var(--color-muted)', textTransform: 'uppercase', letterSpacing: '0.07em' }}>{label}</p>
                    <p style={{ margin: '1px 0 0', fontSize: 12, fontWeight: 500, color: '#fff' }}>{value}</p>
                  </div>
                </div>
              )
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.15 }}
          >
            <form onSubmit={handleSubmit} noValidate
              style={{ background: 'var(--color-card)', border: '1px solid #1e2828', borderRadius: 20, padding: 'clamp(1.5rem,3vw,2rem)', display: 'flex', flexDirection: 'column', gap: 16 }}
            >
              <div className="card-accent-top" style={{ margin: '-1px -1px 0', borderRadius: '20px 20px 0 0' }} />

              <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: 14 }}>
                {[
                  { name: 'name',  label: 'Name',  type: 'text',  placeholder: 'Your name' },
                  { name: 'email', label: 'Email', type: 'email', placeholder: 'hello@example.com' },
                ].map(f => (
                  <div key={f.name}>
                    <label style={{ display: 'block', fontSize: 11, color: 'var(--color-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      {f.label} <span style={{ color: 'var(--color-accent-violet)' }}>*</span>
                    </label>
                    <input type={f.type} name={f.name} value={form[f.name]} onChange={handleChange} placeholder={f.placeholder} className="form-control" style={inp(!!errors[f.name])}
                      onFocus={e => { e.target.style.borderColor = errors[f.name] ? '#7F1D1D' : 'rgba(108,99,255,0.5)'; }}
                      onBlur={e  => { e.target.style.borderColor = errors[f.name] ? '#7F1D1D' : '#1e2828'; }}
                    />
                    {errors[f.name] && <p style={{ margin: '4px 0 0', fontSize: 11, color: '#F87171', display: 'flex', alignItems: 'center', gap: 4 }}><AlertCircle size={10} />{errors[f.name]}</p>}
                  </div>
                ))}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11, color: 'var(--color-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Subject <span style={{ color: 'var(--color-accent-violet)' }}>*</span>
                </label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange} placeholder="Let's collaborate" className="form-control" style={inp(!!errors.subject)}
                  onFocus={e => { e.target.style.borderColor = errors.subject ? '#7F1D1D' : 'rgba(108,99,255,0.5)'; }}
                  onBlur={e  => { e.target.style.borderColor = errors.subject ? '#7F1D1D' : '#1e2828'; }}
                />
                {errors.subject && <p style={{ margin: '4px 0 0', fontSize: 11, color: '#F87171', display: 'flex', alignItems: 'center', gap: 4 }}><AlertCircle size={10} />{errors.subject}</p>}
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 11, color: 'var(--color-muted)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  Message <span style={{ color: 'var(--color-accent-violet)' }}>*</span>
                </label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell me about your idea..." className="form-control" style={{ ...inp(!!errors.message), resize: 'none' }}
                  onFocus={e => { e.target.style.borderColor = errors.message ? '#7F1D1D' : 'rgba(108,99,255,0.5)'; }}
                  onBlur={e  => { e.target.style.borderColor = errors.message ? '#7F1D1D' : '#1e2828'; }}
                />
                {errors.message && <p style={{ margin: '4px 0 0', fontSize: 11, color: '#F87171', display: 'flex', alignItems: 'center', gap: 4 }}><AlertCircle size={10} />{errors.message}</p>}
              </div>

              {status === 'success' && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderRadius: 10, fontSize: 13, background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', color: '#86efac' }}>
                  <CheckCircle2 size={14} /> Your email client should have opened!
                </motion.div>
              )}

              <button type="submit" disabled={status === 'loading'} className="btn-primary w-full sm:w-auto justify-center">
                {status === 'loading'
                  ? <><Loader2 size={13} className="animate-spin" /> Sending…</>
                  : <><Send size={13} /> Send Message</>
                }
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
