'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { SERVICES } from '@/content/services';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Our Work', href: '/our-work' },
  { label: 'Industries', href: '/industries' },
  { label: 'Technologies', href: '/technologies' },
  { label: 'Process', href: '/process' },
  { label: 'Insights', href: '/insights' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const dropdownPanelRef = useRef<HTMLDivElement>(null);
  const servicesBtnRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const prevMobileOpen = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Smooth GSAP entrance for desktop Services mega menu
  useEffect(() => {
    if (!servicesOpen || !dropdownPanelRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      dropdownPanelRef.current,
      { opacity: 0, y: -8, scale: 0.985 },
      { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }, [servicesOpen]);

  // Smooth GSAP slide entrance for mobile drawer
  useEffect(() => {
    if (!mobileOpen || !mobileDrawerRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      mobileDrawerRef.current,
      { xPercent: 12, opacity: 0.85 },
      { xPercent: 0, opacity: 1, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }, [mobileOpen]);

  // Close menus on route change
  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Outside click & Escape handling for desktop Services dropdown
  useEffect(() => {
    if (!servicesOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        servicesBtnRef.current?.focus();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [servicesOpen]);

  // Scroll lock, Escape key, and focus management for mobile drawer
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      mobileCloseRef.current?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMobileOpen(false);
        }
      };
      document.addEventListener('keydown', onKey);
      prevMobileOpen.current = true;
      return () => {
        document.body.style.overflow = '';
        document.removeEventListener('keydown', onKey);
      };
    } else {
      document.body.style.overflow = '';
      if (prevMobileOpen.current) {
        prevMobileOpen.current = false;
        mobileToggleRef.current?.focus();
      }
    }
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isServicesActive = pathname.startsWith('/services');

  return (
    <header
      data-surface="dark"
      data-animate="navbar"
      className={`on-dark sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'border-b border-aqua/15 bg-navy/95 backdrop-blur-md shadow-[0_8px_28px_-16px_rgba(0,0,0,0.6)]'
          : 'border-b border-white/10 bg-navy'
      }`}
    >
      <div className="container-site flex min-h-[76px] items-center justify-between gap-4 py-2">
        {/* Wordmark */}
        <Link
          href="/"
          className="shrink-0 rounded-md focus-visible:outline-aqua"
          aria-label="BloomStack Home"
        >
          <BrandMark variant="dark" />
        </Link>

        {/* Desktop navigation — switches to mobile drawer below xl to avoid crowding */}
        <nav aria-label="Primary" className="hidden items-center justify-center gap-1 xl:flex">
          <Link
            href="/"
            className={`relative rounded-md px-2.5 py-2 text-[0.875rem] font-medium transition-colors ${
              pathname === '/' ? 'text-aqua' : 'text-slate-on-dark hover:text-white'
            }`}
          >
            Home
            {pathname === '/' && (
              <span
                aria-hidden="true"
                className="absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-aqua"
              />
            )}
          </Link>

          {/* Services mega dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              ref={servicesBtnRef}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="desktop-services-menu"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`relative inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-[0.875rem] font-medium transition-colors ${
                isServicesActive || servicesOpen
                  ? 'text-aqua'
                  : 'text-slate-on-dark hover:text-white'
              }`}
            >
              Services
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-aqua' : ''
                }`}
              />
              {isServicesActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-aqua"
                />
              )}
            </button>

            {servicesOpen && (
              <div
                ref={dropdownPanelRef}
                id="desktop-services-menu"
                role="region"
                aria-label="BloomStack services"
                className="absolute left-0 top-full z-50 mt-3 w-[640px] rounded-2xl border border-aqua/20 bg-navy-elevated p-5 shadow-[var(--shadow-dark)]"
              >
                <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <p className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-aqua">
                      Six Core Services
                    </p>
                    <p className="mt-0.5 text-[0.82rem] text-slate-on-dark">
                      Design, engineering and automation in one joined-up team.
                    </p>
                  </div>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-[0.84rem] font-semibold text-aqua hover:text-white"
                  >
                    View all
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.href}
                      className={`group rounded-lg border p-3 transition-colors ${
                        pathname === service.href
                          ? 'border-aqua/40 bg-navy/80'
                          : 'border-transparent hover:border-aqua/25 hover:bg-navy/70'
                      }`}
                    >
                      <span className="block font-display text-[0.9rem] font-semibold text-white group-hover:text-aqua">
                        {service.title}
                      </span>
                      <span className="mt-1 line-clamp-2 block text-[0.78rem] leading-snug text-slate-on-dark">
                        {service.homeSummary}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.slice(1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative rounded-md px-2.5 py-2 text-[0.875rem] font-medium whitespace-nowrap transition-colors ${
                isActive(item.href) ? 'text-aqua' : 'text-slate-on-dark hover:text-white'
              }`}
            >
              {item.label}
              {isActive(item.href) && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-aqua"
                />
              )}
            </Link>
          ))}
          <Link
            href="/get-a-quote"
            data-magnetic="true"
            className="ml-3 inline-flex items-center gap-1.5 rounded-lg bg-aqua px-4 py-2.5 text-[0.875rem] font-semibold text-navy whitespace-nowrap transition-colors hover:bg-aqua-soft"
          >
            Start Your Project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </nav>

        {/* Mobile menu button */}
        <div className="ml-auto xl:hidden">
          <button
            ref={mobileToggleRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-aqua hover:text-aqua xl:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile / compact tablet drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] xl:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div
            className="fixed inset-0 bg-navy-deep/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={mobileDrawerRef}
            id="mobile-nav-drawer"
            className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col border-l border-aqua/20 bg-navy shadow-[var(--shadow-dark)]"
          >
            <div className="flex min-h-[76px] items-center justify-between gap-3 border-b border-white/10 px-5">
              <BrandMark variant="dark" />
              <button
                ref={mobileCloseRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-aqua hover:text-aqua"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1">
                <li>
                  <Link
                    href="/"
                    className={`block rounded-lg px-3 py-3 text-[1rem] font-medium ${
                      pathname === '/' ? 'bg-navy-elevated text-aqua' : 'text-white hover:bg-navy-elevated'
                    }`}
                  >
                    Home
                  </Link>
                </li>

                <li>
                  <button
                    type="button"
                    aria-expanded={mobileServicesOpen}
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-[1rem] font-medium ${
                      isServicesActive ? 'text-aqua' : 'text-white hover:bg-navy-elevated'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 transition-transform ${mobileServicesOpen ? 'rotate-180 text-aqua' : ''}`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <ul className="mt-1 space-y-1 border-l border-aqua/25 pl-4 ml-3">
                      <li>
                        <Link
                          href="/services"
                          className="block rounded-md px-3 py-2 text-[0.9rem] font-semibold text-aqua hover:bg-navy-elevated"
                        >
                          All Services Overview
                        </Link>
                      </li>
                      {SERVICES.map((service) => (
                        <li key={service.slug}>
                          <Link
                            href={service.href}
                            className={`block rounded-md px-3 py-2 text-[0.9rem] ${
                              pathname === service.href
                                ? 'text-aqua font-medium'
                                : 'text-slate-on-dark hover:text-white'
                            }`}
                          >
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>

                {NAV_LINKS.slice(1).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`block rounded-lg px-3 py-3 text-[1rem] font-medium ${
                        isActive(item.href)
                          ? 'bg-navy-elevated text-aqua'
                          : 'text-white hover:bg-navy-elevated'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-white/10 p-5">
              <Link
                href="/get-a-quote"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-aqua px-5 py-3.5 text-[0.95rem] font-semibold text-navy transition-colors hover:bg-aqua-soft"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
