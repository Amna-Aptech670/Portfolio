import React from 'react';
import { BadgeCheck, BriefcaseBusiness, GraduationCap, Layers3 } from 'lucide-react';

const strengths = [
  {
    icon: GraduationCap,
    title: 'Software engineering foundation',
    text: 'Studying ADSE at Aptech with a practical focus on full-stack web development.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Customer-facing discipline',
    text: 'Three years in customer service shaped how I listen, document issues, and solve under pressure.',
  },
  {
    icon: Layers3,
    title: 'End-to-end thinking',
    text: 'Comfortable moving from database structure to backend logic to the interface users touch.',
  },
];

const technologies = ['C#', 'ASP.NET Core MVC', 'React.js', 'SQL Server', 'MySQL', 'JavaScript'];

const About = () => {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            About
          </p>
          <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
            I build with technical care and real user awareness.
          </h2>
          <p className="mt-6 text-base leading-8 text-muted sm:text-lg">
            I'm a Software Engineering student pursuing an Advanced Diploma (ADSE) at
            Aptech, with hands-on experience building full-stack web applications. My
            path here was not linear - before development, I spent three years in
            customer service, resolving client issues and coordinating logistics in a
            fast-paced environment.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6 shadow-2xl shadow-black/20 sm:p-8">
            <div className="mb-8 flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-gold/10 text-gold">
                <BadgeCheck className="size-5" />
              </span>
              <div>
                <p className="text-sm text-muted">Current focus</p>
                <h3 className="text-xl font-semibold text-ivory">Internship-ready full-stack work</h3>
              </div>
            </div>

            <p className="text-base leading-8 text-muted">
              Today I build with C#, ASP.NET Core MVC, React.js, and SQL Server / MySQL / MongoDB.
              I like shaping the whole product path: designing the database, writing
              backend logic, and refining the UI into something clear and responsive.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1.5 text-sm font-medium text-gold"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            {strengths.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-white/10 bg-panel/70 p-6 shadow-xl shadow-black/10 transition-transform duration-200 hover:-translate-y-1"
              >
                <item.icon className="mb-5 size-6 text-teal" />
                <h3 className="text-lg font-semibold text-ivory">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
