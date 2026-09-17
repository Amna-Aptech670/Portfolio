import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, LayoutDashboard, ShoppingBag, Store, Globe, LayoutGrid } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Admin Dashboard - E-Commerce Management',
    stack: ['React', 'Vite', 'Tailwind CSS', 'shadcn/ui'],
    description: 'A responsive admin dashboard for managing an e-commerce catalog, with authentication, protected routing, product management, and dark/light theme support.',
    github: 'https://github.com/amna-670/admin-dashboard',
    live: 'https://product-admin-portal.vercel.app/login',
    images: [
      '/projects/Admin-Dashboard/admin-dashboard-1.webp',
      '/projects/Admin-Dashboard/admin-dashboard-2.webp',
      '/projects/Admin-Dashboard/admin-dashboard-3.webp',
      '/projects/Admin-Dashboard/admin-dashboard-4.webp',
    ],
    icon: LayoutGrid,
    accent: 'text-blue',
  },
  {
    title: 'ABCD Mall Management System',
    stack: ['ASP.NET Core MVC', 'C#', 'SQL Server'],
    description: 'A full-stack mall management system with an admin dashboard for shops, movies, food courts, tickets, and feedback. Built with MVC separation of concerns and validation logic for data integrity.',
    github: 'https://github.com/amna-670/ABCDMallWebsite',
    live: 'http://amna-abcdmall.runasp.net/',
    images: [
      '/projects/ABCD-Mall/abcd-mall-1.webp',
      '/projects/ABCD-Mall/abcd-mall-2.webp',
      '/projects/ABCD-Mall/abcd-mall-3.webp',
      '/projects/ABCD-Mall/abcd-mall-4.webp',
    ],
    icon: LayoutDashboard,
    accent: 'text-teal',
  },
  {
    title: 'GlamAura - E-Commerce Platform',
    stack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    description: 'A full-stack e-commerce platform for a cosmetics and jewelry brand, with category filtering, a cart and checkout flow, and an admin panel with full CRUD, sales reports, and database backups.',
    github: 'https://github.com/amna-670/GlamAura',
    images: [
      '/projects/Glamaura/glamaura-1.webp',
      '/projects/Glamaura/glamaura-2.webp',
      '/projects/Glamaura/glamaura-3.webp',
      '/projects/Glamaura/glamaura-4.webp',
      '/projects/Glamaura/glamaura-5.webp',
    ],
    icon: ShoppingBag,
    accent: 'text-coral',
  },
  {
    title: 'Eyeonic - Eyewear E-Commerce Site',
    stack: ['HTML', 'CSS', 'JavaScript'],
    description: 'A responsive multi-page front-end for an eyewear brand, with a homepage carousel, brand/category filtering, and a product comparison feature.',
    github: 'https://github.com/amna-670/eyeonic-ecommerce-website',
    live: 'https://eyeonic-ecommerce-website.vercel.app/',
    images: [
      '/projects/Eyeonic/eyeonic-1.webp',
      '/projects/Eyeonic/eyeonic-2.webp',
      '/projects/Eyeonic/eyeonic-3.webp',
      '/projects/Eyeonic/eyeonic-4.webp',
      '/projects/Eyeonic/eyeonic-5.webp',
    ],
    icon: Store,
    accent: 'text-gold',
  },
];

const ProjectThumbnail = ({ project }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const images = project.images ?? [];
  const hasMultiple = images.length > 1;

  const goPrev = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const goNext = (e) => {
    e.stopPropagation();
    setActiveIndex((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  return (
    <Dialog onOpenChange={(open) => open && setActiveIndex(0)}>
      <DialogTrigger asChild>
  <button
    type="button"
    className="group/image relative h-48 w-full overflow-hidden rounded-2xl border border-white/10 bg-ink/60 sm:size-24"
  >
    {!imageFailed && images[0] ? (
      <img
        src={images[0]}
        alt={`${project.title} preview`}
        loading="lazy"
        onError={() => setImageFailed(true)}
        className="size-full object-cover transition-transform duration-500 group-hover/image:scale-110"
      />
    ) : (
      <div className="grid size-full place-items-center">
        <project.icon className={`size-7 ${project.accent}`} />
      </div>
    )}

    <div className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover/image:bg-ink/50 group-hover/image:opacity-100">
      <Expand className="size-5 text-ivory" />
    </div>
  </button>
</DialogTrigger>

      <DialogContent className="w-[95vw] max-w-[95vw] border-white/10 bg-ink p-3 sm:max-w-[90vw] sm:p-4">
        <DialogTitle className="sr-only">{project.title} screenshots</DialogTitle>

        {!imageFailed && images.length > 0 ? (
          <div className="relative h-[80vh] w-full">
            <img
              src={images[activeIndex]}
              alt={`${project.title} screenshot ${activeIndex + 1}`}
              loading="lazy"
              className="size-full rounded-xl object-contain"
            />

            {hasMultiple && (
              <>
                <button type="button" onClick={goPrev} className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-ink/70 text-ivory transition hover:bg-ink/90">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={goNext} className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-ink/70 text-ivory transition hover:bg-ink/90">
                  <ChevronRight className="size-5" />
                </button>
                <div className="mt-4 flex justify-center gap-2">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIndex(i);
                      }}
                      className={`size-2 rounded-full transition-all ${i === activeIndex ? 'w-6 bg-gold' : 'bg-white/20'}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="grid aspect-video place-items-center rounded-xl bg-white/4 text-sm text-muted">
            No image available for this project yet
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

const Projects = () => {
  const projectsRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.projects-header', { opacity: 0, y: 35 }, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.projects-header', start: 'top 82%', once: true },
      });

      gsap.utils.toArray('.project-card').forEach((card) => {
        const thumbnail = card.querySelector('.project-thumbnail');
        const content = card.querySelector('.project-content');
        const actions = card.querySelector('.project-actions');
        const badges = card.querySelectorAll('.project-badge');

        const timeline = gsap.timeline({
          scrollTrigger: { trigger: card, start: 'top 82%', once: true },
        });

        timeline.fromTo(card, { opacity: 0, y: 45 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' });

        if (thumbnail) {
          timeline.fromTo(thumbnail, { opacity: 0, x: -30, scale: 0.95 }, {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power3.out',
          }, '-=0.4');
        }

        if (content) {
          timeline.fromTo(content, { opacity: 0, y: 25 }, {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
          }, '-=0.4');
        }

        if (badges.length) {
          timeline.fromTo(badges, { opacity: 0, y: 10, scale: 0.9 }, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.35,
            stagger: 0.06,
            ease: 'back.out(1.4)',
          }, '-=0.25');
        }

        if (actions) {
          timeline.fromTo(actions, { opacity: 0, x: 25 }, {
            opacity: 1,
            x: 0,
            duration: 0.5,
            ease: 'power3.out',
          }, '-=0.35');
        }
      });
    }, projectsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={projectsRef} id="projects" className="scroll-mt-24 px-5 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="projects-header mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-gold">Projects</p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
              Selected work with full-stack thinking behind it.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-muted">
            Coursework and personal builds focused on practical dashboards, commerce flows, database work, and responsive UI.
          </p>
        </div>

        <div className="grid gap-5">
          {projects.map((project, index) => (
            <article key={project.title} className="project-card group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/4 p-6 shadow-2xl shadow-black/15 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 sm:p-7">
              <div className="absolute right-6 top-6 text-7xl font-semibold text-white/3">0{index + 1}</div>

              <div className="relative grid gap-6 lg:grid-cols-[auto_1fr_auto] lg:items-start">
                <div className="project-thumbnail">
                  <ProjectThumbnail project={project} />
                </div>

                <div className="project-content">
                  <h3 className="max-w-2xl text-xl font-semibold text-ivory sm:text-2xl">{project.title}</h3>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-muted sm:text-base">{project.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span key={tech} className="project-badge rounded-full border border-white/10 bg-white/4 px-3 py-1.5 text-xs font-medium text-muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="project-actions flex gap-3 lg:self-center">
                  <Button asChild variant="outline" className="h-11 rounded-full border-white/10 bg-white/3 px-4 text-ivory hover:bg-white/8">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <FaGithub className="mr-1 size-4" /> Source <ArrowUpRight className="ml-1 size-4" />
                    </a>
                  </Button>

                  {project.live && (
                    <Button asChild variant="outline" className="h-11 rounded-full border-white/10 bg-white/3 px-4 text-ivory hover:bg-white/8">
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <Globe className="mr-1 size-4" /> Live Demo <ArrowUpRight className="ml-1 size-4" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;