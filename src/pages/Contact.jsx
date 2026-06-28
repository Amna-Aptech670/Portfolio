import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { ArrowUpRight, CheckCircle2, Mail, MessageSquare, Send } from 'lucide-react';

const contactLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/amna-670',
    icon: FaGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/amna-idrees-1b38a5325',
    icon: FaLinkedin,
  },
];

const inputClasses =
  'min-h-12 rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 text-ivory outline-none transition-colors placeholder:text-muted/50 focus:border-gold/60 focus:bg-ink';

const Contact = () => {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/mgopdbdd', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:pt-6">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            Contact
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
            Let's build something useful together.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Open to internships and entry-level full-stack roles. Send a message, or
            find me on GitHub and LinkedIn.
          </p>

          <div className="mt-10 grid gap-3">
            <div className="rounded-3xl border border-white/10 bg-white/4 p-5">
              <Mail className="mb-4 size-5 text-teal" />
              <p className="text-sm text-muted">Best for</p>
              <p className="mt-1 text-lg font-semibold text-ivory">Internship and junior role opportunities</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 text-sm font-medium text-muted transition-colors hover:border-gold/40 hover:text-gold"
                >
                  <link.icon className="size-4" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-white/5 p-5 shadow-2xl shadow-black/25 sm:p-7">
          <div className="mb-7 flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-gold/10 text-gold">
              <MessageSquare className="size-5" />
            </span>
            <div>
              <p className="text-sm text-muted">Message form</p>
              <h3 className="text-xl font-semibold text-ivory">Tell me what you are hiring for</h3>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5">
            <div className="grid gap-2">
              <label htmlFor="name" className="text-sm font-medium text-ivory">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className={inputClasses}
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="email" className="text-sm font-medium text-ivory">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="you@example.com"
                className={inputClasses}
              />
            </div>

            <div className="grid gap-2">
              <label htmlFor="message" className="text-sm font-medium text-ivory">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Share the role, project, or opportunity..."
                className={`${inputClasses} resize-none`}
              />
            </div>

            <Button
              type="submit"
              disabled={status === 'sending'}
              className="h-12 w-full rounded-full bg-gold px-6 text-base font-semibold text-ink hover:bg-gold/90 sm:w-fit"
            >
              {status === 'sending' ? 'Sending...' : 'Send message'}
              {status === 'sending' ? <Send className="ml-1 size-4" /> : <ArrowUpRight className="ml-1 size-4" />}
            </Button>

            {status === 'success' && (
              <p className="inline-flex items-center gap-2 rounded-2xl border border-gold/20 bg-gold/10 px-4 py-3 text-sm text-gold">
                <CheckCircle2 className="size-4" />
                Thanks - I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="rounded-2xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
                Something went wrong. Try emailing me directly instead.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
