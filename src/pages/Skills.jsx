import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Languages & Frameworks',
    skills: [
      'C#',
      'ASP.NET Core MVC',
      'React.js',
      'React Router DOM',
      'Vite',
      'JavaScript',
      'PHP',
      'HTML5',
      'CSS',
    ],
  },
  {
    title: 'Concepts & Practices',
    skills: [
      'Responsive Web Design',
      'Admin Panel Development',
      'MVC Architecture',
      'Component-Based Architecture',
    ],
  },
  {
    title: 'Databases',
    skills: ['SQL Server', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Tools & Workflow',
    skills: ['GitHub', 'Visual Studio 2022', 'Microsoft Office'],
  },
  {
    title: 'Soft Skills',
    skills: [
      'Communication',
      'Problem-Solving',
      'Active Listening',
      'Fast Learner',
    ],
  },
  {
    title: 'CSS Frameworks & Styling',
    skills: ['Bootstrap', 'Tailwind CSS', 'shadcn/ui', 'CSS Modules'],
  },
];

const Skills = () => {
  const skillsRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading
      gsap.fromTo(
        '.skills-intro',
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-intro',
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Main toolbox container
      gsap.fromTo(
        '.skills-panel',
        {
          opacity: 0,
          y: 40,
          scale: 0.98,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-panel',
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Left toolbox content
      gsap.fromTo(
        '.toolbox-content',
        {
          opacity: 0,
          x: -30,
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.skills-panel',
            start: 'top 75%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.skill-category',
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.categories-container',
            start: 'top 80%',
            once: true,
          },
        }
      );

      // Skill badges
      gsap.fromTo(
        '.skill-badge',
        {
          opacity: 0,
          scale: 0.85,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.04,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: '.categories-container',
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, skillsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={skillsRef}
      id="skills"
      className="scroll-mt-24 px-5 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Intro */}
        <div className="skills-intro mb-12 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-gold">
            Skills
          </p>

          <h2 className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl lg:text-5xl">
            A focused toolkit for building polished, reliable products.
          </h2>

          <p className="mt-6 text-base leading-8 text-muted sm:text-lg">
            I blend frontend, backend, and product thinking to turn ideas into clean,
            working software with a strong emphasis on structure and usability.
          </p>
        </div>

        {/* Main Skills Panel */}
        <div className="skills-panel mt-12 rounded-[1.75rem] border border-white/10 bg-white/4 p-6 shadow-2xl shadow-black/20 sm:p-8">

          <div className="grid gap-6 lg:grid-cols-[0.6fr_1.4fr]">

            {/* Toolbox */}
            <div className="toolbox-content flex flex-col gap-4 rounded-[1.25rem] border border-white/10 bg-ink/60 p-4 sm:p-5">

              <div>
                <p className="text-sm text-muted">
                  Toolbox
                </p>

                <h3 className="mt-2 text-lg font-semibold text-ivory sm:text-xl">
                  Core stack for full-stack work
                </h3>

                <p className="mt-2 text-sm leading-6 text-muted">
                  A practical mix of frontend, backend, and database tools.
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
                {[
                  'Full-stack development across web apps',
                  'Clean, component-based UI architecture',
                  'Database design & backend logic',
                  'Responsive, accessible interfaces',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-2.5"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />

                    <p className="text-sm leading-6 text-muted">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-auto grid grid-cols-2 gap-3 border-t border-white/10 pt-4">

                <div>
                  <p className="text-2xl font-semibold text-gold">
                    6+
                  </p>

                  <p className="text-xs text-muted">
                    Categories
                  </p>
                </div>

                <div>
                  <p className="text-2xl font-semibold text-gold">
                    20+
                  </p>

                  <p className="text-xs text-muted">
                    Technologies
                  </p>
                </div>

              </div>
            </div>

            {/* Categories */}
            <div className="categories-container grid gap-4 md:grid-cols-2">

              {skillCategories.map((category) => (
                <article
                  key={category.title}
                  className="skill-category rounded-[1.35rem] border border-white/10 bg-panel/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/30"
                >
                  <h3 className="text-lg font-semibold text-gold">
                    {category.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="skill-badge rounded-full border border-gold/20 bg-gold/10 px-3 py-1.5 text-sm font-medium text-gold transition-colors duration-200 hover:border-gold/40 hover:bg-gold/15"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;