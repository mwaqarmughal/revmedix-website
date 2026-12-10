import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Linkedin, Mail, Menu, Phone } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import Logo from '@/components/site/Logo';
import { NAV, SITE } from '@/lib/siteData';

function DesktopNav() {
  return (
    <nav className="hidden items-center gap-1 xl:flex">
      {NAV.map((item) =>
        item.children ? (
          <div key={item.to} className="group relative">
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`
              }
            >
              {item.label}
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </NavLink>
            <div className="invisible absolute left-0 top-full z-50 w-64 pt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              <div className="rounded-xl border border-border bg-card p-2 shadow-lg">
                <Link
                  to={item.to}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-foreground hover:bg-secondary"
                >
                  All services
                </Link>
                {item.children.map((child) => (
                  <Link
                    key={child.to}
                    to={child.to}
                    className="block rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                isActive ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
              }`
            }
          >
            {item.label}
          </NavLink>
        ),
      )}
    </nav>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-navy-deep text-white/80">
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-4 text-xs sm:px-6">
          <div className="flex items-center gap-4">
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-accent" strokeWidth={2.2} />
              {SITE.phoneDisplay}
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="hidden items-center gap-1.5 transition-colors hover:text-white sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-accent" strokeWidth={2.2} />
              {SITE.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden font-medium tracking-wide lg:inline">
              {SITE.tagline}
            </span>
            <a
              href={SITE.linkedIn}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              aria-label="RevMedix Solutions on LinkedIn"
            >
              <Linkedin className="h-3.5 w-3.5 text-accent" strokeWidth={2.2} />
              <span className="hidden sm:inline">LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-border/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo showName />
          <DesktopNav />
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/contact"
              className="inline-flex h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-accent-foreground shadow-sm transition-all hover:brightness-105 active:scale-[0.98]"
            >
              Free Revenue Assessment
            </Link>
          </div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-foreground xl:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 overflow-y-auto bg-background">
              <div className="mt-8 flex flex-col gap-1">
                {NAV.map((item) => (
                  <div key={item.to}>
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-3 text-base font-medium text-foreground hover:bg-secondary"
                    >
                      {item.label}
                    </Link>
                    {item.children?.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg px-6 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ))}
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex h-12 items-center justify-center rounded-full bg-accent px-4 text-sm font-semibold text-accent-foreground"
                >
                  Free Revenue Assessment
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
