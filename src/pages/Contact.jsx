import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck, FiAlertCircle, FiLinkedin } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { personalInfo } from '../data';

const contactInfo = [
  { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}`, color: '#00e5ff' },
  { icon: FiPhone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone}`, color: '#7c3aed' },
  { icon: FiMapPin, label: 'Location', value: 'Ahmedabad, Gujarat, India', href: null, color: '#f72585' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/vishal0421', href: personalInfo.linkedin, color: '#0ea5e9' },
  { icon: SiGithub, label: 'GitHub', value: 'github.com/vishal0421', href: personalInfo.github, color: '#a78bfa' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.length < 20) errs.message = 'Please write at least 20 characters';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  const text = `
Name: ${form.name}
Email: ${form.email}
Subject: ${form.subject}

Message:
${form.message}
  `;

  const whatsappUrl =
    `https://wa.me/919558698837?text=${encodeURIComponent(text)}`;

  window.open(whatsappUrl, '_blank');
};

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="section-container">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <p className="section-label mb-3">Let's Connect</p>
          <h1 className="section-title text-white mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
            Have a project in mind or want to discuss opportunities? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 max-w-5xl mx-auto">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass-card p-6 mb-8">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(0,229,255,0.08)', border: '1px solid rgba(0,229,255,0.15)' }}>
                <FiMail size={20} className="text-[#00e5ff]" />
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">Let's Work Together</h3>
              <p className="text-white/40 text-sm leading-relaxed">
                I'm actively looking for internships and freelance opportunities. Let's build something amazing together.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs font-mono">Available for hire</span>
              </div>
            </div>

            {contactInfo.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="glass-card p-4 flex items-center gap-4 hover:border-cyan-400/20 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.color}10`, border: `1px solid ${item.color}20` }}>
                  <item.icon size={16} style={{ color: item.color }} />
                </div>
                <div className="min-w-0">
                  <p className="text-white/30 text-xs font-mono">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                      className="text-white/65 text-sm hover:text-white transition-colors truncate block">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-white/65 text-sm truncate">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-8">
              <h3 className="font-display font-bold text-white text-xl mb-6">Send a Message</h3>

              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
                      style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)' }}
                    >
                      <FiCheck size={28} className="text-emerald-400" />
                    </motion.div>
                    <h4 className="font-display font-bold text-white text-xl mb-2">Message Sent!</h4>
                    <p className="text-white/40 text-sm">Thanks for reaching out. I'll get back to you soon.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <FormField
                        label="Full Name"
                        name="name"
                        type="text"
                        placeholder="Vishal Kanzariya"
                        value={form.name}
                        error={errors.name}
                        onChange={handleChange}
                      />
                      <FormField
                        label="Email Address"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        error={errors.email}
                        onChange={handleChange}
                      />
                    </div>
                    <FormField
                      label="Subject"
                      name="subject"
                      type="text"
                      placeholder="Let's work together"
                      value={form.subject}
                      error={errors.subject}
                      onChange={handleChange}
                    />
                    <FormField
                      label="Message"
                      name="message"
                      type="textarea"
                      placeholder="Tell me about your project or opportunity..."
                      value={form.message}
                      error={errors.message}
                      onChange={handleChange}
                      rows={5}
                    />

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-primary w-full justify-center py-4 text-sm"
                    >
                      <span className="flex items-center gap-2">
                        {status === 'sending' ? (
                          <>
                            <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                              ⟳
                            </motion.span>
                            Sending...
                          </>
                        ) : (
                          <>
                            <FiSend size={15} />
                            Send Message
                          </>
                        )}
                      </span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, name, type, placeholder, value, error, onChange, rows }) {
  return (
    <div>
      <label className="block text-white/50 text-xs font-mono mb-2 tracking-wide">{label}</label>
      {type === 'textarea' ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
          className="glass-input resize-none"
          style={error ? { borderColor: 'rgba(247,37,133,0.5)', background: 'rgba(247,37,133,0.04)' } : {}}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="glass-input"
          style={error ? { borderColor: 'rgba(247,37,133,0.5)', background: 'rgba(247,37,133,0.04)' } : {}}
        />
      )}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1 mt-1.5 text-xs"
          style={{ color: '#f72585' }}
        >
          <FiAlertCircle size={11} />
          {error}
        </motion.p>
      )}
    </div>
  );
}
