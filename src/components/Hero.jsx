import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Code2, Database, Mail, Server } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Button } from './ui/button';
import heroImage from '@/assets/hero-image.jpg';

const Hero = () => {
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      

      tl.from('.hero-badge', { opacity: 0, y: -25, duration: 0.7 })
        .from('.hero-name', { opacity: 0, y: 30, duration: 0.7 }, '-=0.35')
        .from('.hero-title', { opacity: 0, y: 45, duration: 0.9 }, '-=0.35')
        .from('.hero-description', { opacity: 0, y: 30, duration: 0.7 }, '-=0.5')
        .from('.hero-buttons', { opacity: 0, y: 25, duration: 0.6 }, '-=0.35')
        .from('.hero-image', {opacity: 0, x: 40, duration: 0.7,}, 0.2)
        .from('.hero-card', { opacity: 0, y: 35, scale: 0.95, duration: 0.6, stagger: 0.12 }, '-=0.2')
        .from('.hero-social', { opacity: 0, y: 20, scale: 0.8, duration: 0.5, stagger: 0.1 }, '-=0.25')
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative isolate min-h-[calc(100svh-4.5rem)] px-5 py-16 sm:px-6 lg:py-20"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">

        <div>
          <div className="hero-badge mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3 py-2 text-sm text-muted shadow-lg shadow-black/10">
            <span className="size-2 rounded-full bg-teal shadow-[0_0_18px_rgba(111,214,194,0.7)]" />
            Available for internship and junior roles
          </div>

          <p className="hero-name mb-3 font-mono text-2xl font-bold tracking-wide text-gold">
            Hi, I'm Amna Idrees
          </p>

          <h1 className="hero-title max-w-3xl font-display text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">
            Full-stack developer building polished, reliable web apps.
          </h1>

          <p className="hero-description mt-7 max-w-3xl text-base leading-8 text-muted sm:text-lg">
            I work across React.js, ASP.NET Core, C#, and SQL to turn practical
            ideas into clean interfaces, structured backends, and user-friendly
            workflows.
          </p>

          <div className="hero-buttons mt-10 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-12 rounded-full bg-gold px-6 text-base font-semibold text-ink hover:bg-gold/90"
            >
              <a href="#projects">
                View my work
                <ArrowUpRight className="ml-1 size-4" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 rounded-full border-white/10 bg-white/3 px-6 text-base font-semibold text-ivory hover:bg-white/[0.07]"
            >
              <a href="#contact">Get in touch</a>
            </Button>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: Code2, label: 'Frontend', value: 'React' },
              { icon: Server, label: 'Backend', value: 'ASP.NET' },
              { icon: Database, label: 'Database', value: 'SQL' },
            ].map((item) => (
              <div
                key={item.label}
                className="hero-card rounded-2xl border border-white/10 bg-white/[0.035] p-4"
              >
                <item.icon className="mb-3 size-5 text-teal" />
                <p className="text-xs text-muted">{item.label}</p>
                <p className="mt-1 text-sm font-semibold text-ivory">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-4 text-muted">
            <a
              href="https://github.com/amna-670"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social grid size-10 place-items-center rounded-full border border-white/10 bg-white/3 transition-colors hover:border-gold/40 hover:text-gold"
              aria-label="GitHub"
            >
              <FaGithub className="size-5" />
            </a>

            <a
              href="https://www.linkedin.com/in/amna-idrees-1b38a5325"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social grid size-10 place-items-center rounded-full border border-white/10 bg-white/3 transition-colors hover:border-gold/40 hover:text-gold"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="size-5" />
            </a>

            <a
              href="#contact"
              className="hero-social grid size-10 place-items-center rounded-full border border-white/10 bg-white/3 transition-colors hover:border-gold/40 hover:text-gold"
              aria-label="Contact"
            >
              <Mail className="size-5" />
            </a>
          </div>
        </div>

        <div className="hero-image relative mx-auto w-full max-w-md lg:max-w-lg">
  <div className="absolute -inset-6 -z-10 rounded-full bg-gold/10 blur-3xl" />

  <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-2 shadow-2xl shadow-black/30">
    <img
      src={heroImage}
      alt="Developer workspace"
      className="h-auto w-full rounded-[1.5rem] object-contain"
    />
  </div>
</div>

      </div>
    </section>
  );
};

export default Hero;