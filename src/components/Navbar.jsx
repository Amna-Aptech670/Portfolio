import React, { useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from './ui/sheet';
import { ArrowUpRight, Menu } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const getActiveSection = () => {
      const offset = 50;
      const scrollPosition = window.scrollY + offset;

      let currentSection = 'home';

      navLinks.forEach((link) => {
        const section = document.getElementById(link.id);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionBottom = sectionTop + section.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            currentSection = link.id;
          }
        }
      });

      setActiveSection(currentSection);
    };

    getActiveSection();
    window.addEventListener('scroll', getActiveSection, { passive: true });
    window.addEventListener('resize', getActiveSection);

    return () => {
      window.removeEventListener('scroll', getActiveSection);
      window.removeEventListener('resize', getActiveSection);
    };
  }, []);

  const navLinkClasses = (isActive) =>
    `relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'bg-gold/15 text-gold shadow-[0_0_0_1px_rgba(213,177,102,0.2)]'
        : 'text-muted hover:bg-ivory/5 hover:text-ivory'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-ink/75 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-6">
        <a href="#home" className="group inline-flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/5 text-sm font-semibold text-gold shadow-lg shadow-black/20">
            AI
          </span>
          <span className="text-base font-semibold text-ivory">
            amna<span className="text-gold">.</span>
          </span>
        </a>

        <nav className="hidden items-center rounded-full border border-white/10 bg-white/4 p-1 shadow-lg shadow-black/10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={navLinkClasses(activeSection === link.id)}
            >
              {link.name}
            </a>
          ))}
        </nav>

        <Button
          asChild
          className="hidden h-10 rounded-full bg-ivory px-4 text-ink hover:bg-gold md:inline-flex"
        >
          <a href="#contact">
            Hire me
            <ArrowUpRight className="ml-1 size-4" />
          </a>
        </Button>

        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon-lg"
              className="border-white/10 bg-white/5 text-ivory hover:bg-white/10 md:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent className="border-white/10 bg-ink/95 p-6 text-ivory backdrop-blur-xl">
            <SheetTitle className="text-left text-2xl font-semibold text-ivory">
              amna<span className="text-gold">.</span>
            </SheetTitle>
            <div className="mt-8 grid gap-3">
              {navLinks.map((link) => (
                <SheetClose key={link.href} asChild>
                  <a
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`rounded-xl border border-white/10 bg-white/3 px-4 py-3 text-base font-medium text-ivory transition-colors hover:bg-white/[0.07] ${
                      activeSection === link.id ? 'border-gold/30 bg-gold/10 text-gold' : ''
                    }`}
                  >
                    {link.name}
                  </a>
                </SheetClose>
              ))}
            </div>
            <Button asChild className="mt-8 h-11 rounded-full bg-gold text-ink hover:bg-gold/90">
              <a href="#contact" onClick={() => setIsMenuOpen(false)}>
                Start a conversation
                <ArrowUpRight className="ml-1 size-4" />
              </a>
            </Button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default Navbar;
