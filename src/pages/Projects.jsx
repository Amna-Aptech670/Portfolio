import React from 'react';
import { ArrowUpRight, LayoutDashboard, ShoppingBag, Store } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'ABCD Mall Management System',
    stack: ['ASP.NET Core MVC', 'C#', 'SQL Server'],
    description:
      'A full-stack mall management system with an admin dashboard for shops, movies, food courts, tickets, and feedback. Built with MVC separation of concerns and validation logic for data integrity.',
    github: 'https://github.com/amna-670/ABCDMallWebsite',
    icon: LayoutDashboard,
    accent: 'text-teal',
  },
  {
    title: 'GlamAura - E-Commerce Platform',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    description:
      'A full-stack e-commerce platform for a cosmetics and jewelry brand, with category filtering, a cart and checkout flow, and an admin panel with full CRUD, sales reports, and database backups.',
    github: 'https://github.com/amna-670/GlamAura',
    icon: ShoppingBag,
    accent: 'text-coral',
  },
  {
    title: 'Eyeonic - Eyewear E-Commerce Site',
    stack: ['HTML', 'CSS', 'JavaScript'],
    description:
      'A responsive multi-page front-end for an eyewear brand, with a homepage carousel, brand/category filtering, and a product comparison feature.',
    github: 'https://github.com/amna-670/eyeonic-ecommerce-website',
    icon: Store,
    accent: 'text-gold',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="scroll-mt-24 px-5 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-gold">
              Projects
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
              Selected work with full-stack thinking behind it.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-muted">
            Coursework and personal builds focused on practical dashboards, commerce flows,
            database work, and responsive UI.
          </p>
        </div>

        <div className="grid gap-5">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/4 p-6 shadow-2xl shadow-black/15 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 sm:p-7"
            >
              <div className="absolute right-6 top-6 text-7xl font-semibold text-white/3">
                0{index + 1}
              </div>
              <div className="relative grid gap-6 lg:grid-cols-[auto_1fr_auto] lg:items-start">
                <div className="grid size-14 place-items-center rounded-2xl border border-white/10 bg-ink/60">
                  <project.icon className={`size-6 ${project.accent}`} />
                </div>

                <div>
                  <h3 className="max-w-2xl text-xl font-semibold text-ivory sm:text-2xl">{project.title}</h3>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/4 px-3 py-1.5 text-xs font-medium text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-full border-white/10 bg-white/3 px-4 text-ivory hover:bg-white/8 lg:self-center"
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <FaGithub className="mr-1 size-4" />
                    Source
                    <ArrowUpRight className="ml-1 size-4" />
                  </a>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
