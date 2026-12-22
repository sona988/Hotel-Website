import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { SITE_IMAGES, type SiteImageKey } from '../config/images';

interface PageHeroProps {
  kicker?: string;
  title: string;
  subtitle: string;
  imageKey?: SiteImageKey;
  children?: ReactNode;
}

export function PageHero({ kicker, title, subtitle, imageKey, children }: PageHeroProps) {
  const imageSrc = imageKey ? SITE_IMAGES[imageKey].src : '';

  if (imageSrc) {
    return (
      <section className="relative w-full min-h-[340px] sm:min-h-[420px] flex items-end bg-[#2a170e] overflow-hidden border-b border-[#a7823a]/30">
        <img
          src={imageSrc}
          alt={SITE_IMAGES[imageKey!].alt}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1c0f09]/90 via-[#2a170e]/55 to-[#2a170e]/30"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          {kicker && (
            <p className="text-xs sm:text-[13px] tracking-widest uppercase text-[#e6c88a] mb-3">
              {kicker}
            </p>
          )}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium text-[#fbf7f0] leading-[1.08] max-w-3xl">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#efe7da] max-w-2xl leading-relaxed">
            {subtitle}
          </p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[#f4ece0] border-b border-[#ddd0bc]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="text-xs text-[#614b3e] mb-5 flex items-center gap-2">
          <Link to="/" className="hover:text-[#3e2418] transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#3e2418] font-medium">{title}</span>
        </nav>
        {kicker && (
          <p className="text-xs tracking-widest uppercase text-[#856527] mb-3">
            {kicker}
          </p>
        )}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-medium text-[#3e2418] leading-[1.08] max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-[#614b3e] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
