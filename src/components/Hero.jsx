import React from 'react';
import { ArrowUpRight, Code2, Database, Mail, Server } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Button } from './ui/button';

const Hero = () => {
  return (
    <section className="relative isolate min-h-[calc(100svh-4.5rem)] px-5 py-16 sm:px-6 lg:py-20">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-linear-to-r from-transparent via-gold/40 to-transparent" />
      <div className="mx-auto max-w-4xl items-center gap-12">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3 py-2 text-sm text-muted shadow-lg shadow-black/10">
            <span className="size-2 rounded-full bg-teal shadow-[0_0_18px_rgba(111,214,194,0.7)]" />
            Available for internship and junior roles
          </div>

        <p className="mb-3 font-mono text-2xl font-bold tracking-wide text-gold">
           Hi, I'm Amna Idrees
        </p>

          <h1 className="max-w-none font-display text-4xl font-semibold leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">
            Full-stack developer building polished, reliable web apps.
          </h1>
          <p className="mt-7 max-w-3xl text-base leading-8 text-muted sm:text-lg">
            I work across React.js, ASP.NET Core, C#, and SQL to turn practical ideas into
            clean interfaces, structured backends, and user-friendly workflows.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-12 rounded-full bg-gold px-6 text-base font-semibold text-ink hover:bg-gold/90">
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
              <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                <item.icon className="mb-3 size-5 text-teal" />
                <p className="text-xs text-muted">{item.label}</p>
                <p className="mt-1 text-sm font-semibold text-ivory">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-4 text-muted">
            
            <a  href="https://github.com/amna-670"
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/3 transition-colors hover:border-gold/40 hover:text-gold"
              aria-label="GitHub"
            >
              <FaGithub className="size-5" />
            </a>

            
             <a href="https://www.linkedin.com/in/amna-idrees-1b38a5325"
              target="_blank"
              rel="noopener noreferrer"
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/3 transition-colors hover:border-gold/40 hover:text-gold"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="size-5" />
            </a>

            
            <a  href="#contact"
              className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/3 transition-colors hover:border-gold/40 hover:text-gold"
              aria-label="Contact"
            >
              <Mail className="size-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;