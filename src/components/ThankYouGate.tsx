'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { ButtonLink } from '@/components/ui/ButtonLink';

const FLAG_KEY = 'bs_enquiry_confirmed';
const MAX_FLAG_AGE_MS = 5 * 60 * 1000; // 5 minutes

export function ThankYouGate() {
  const router = useRouter();
  const [status, setStatus] = useState<'checking' | 'confirmed' | 'unverified'>('checking');

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(FLAG_KEY);
      if (!raw) {
        setStatus('unverified');
        router.replace('/contact');
        return;
      }
      const ts = Number(raw);
      sessionStorage.removeItem(FLAG_KEY);
      if (Number.isFinite(ts) && Date.now() - ts <= MAX_FLAG_AGE_MS) {
        setStatus('confirmed');
      } else {
        setStatus('unverified');
        router.replace('/contact');
      }
    } catch {
      setStatus('unverified');
    }
  }, [router]);

  if (status === 'checking') {
    return (
      <div className="container-narrow py-24 text-center">
        <p className="text-[1rem] text-slate-on-dark">Checking confirmation status…</p>
      </div>
    );
  }

  if (status === 'unverified') {
    return (
      <div className="container-narrow py-24">
        <h1 className="display-page text-white">No recent submission found</h1>
        <p className="mt-5 max-w-xl text-[1.06rem] leading-[1.7] text-slate-on-dark">
          This page only confirms an enquiry immediately after you submit our Contact or Get a Quote form.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/contact" variant="primary-dark" size="lg">
            Go to Contact Form
          </ButtonLink>
          <ButtonLink href="/" variant="secondary-dark" size="lg">
            Back to Homepage
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="container-narrow py-24 sm:py-28">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-aqua/15 text-aqua border border-aqua/35">
        <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
      </span>
      <h1 className="display-page mt-6 text-white" data-animate="hero-heading">
        Thank you. We have received your message.
      </h1>
      <p className="mt-5 max-w-2xl text-[1.1rem] leading-[1.72] text-slate-on-dark" data-animate="hero-copy">
        We will review what you have shared and follow up with next steps. While you wait, you may like to read about{' '}
        <Link href="/process" className="font-semibold text-aqua underline underline-offset-2 hover:text-white">
          how we work
        </Link>{' '}
        or explore our{' '}
        <Link href="/services" className="font-semibold text-aqua underline underline-offset-2 hover:text-white">
          services
        </Link>
        .
      </p>
      <div className="mt-9">
        <ButtonLink href="/" variant="primary-dark" size="lg">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to the Homepage
        </ButtonLink>
      </div>
    </div>
  );
}
