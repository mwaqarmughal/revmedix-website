import React from 'react';
import { Link } from 'react-router-dom';
import { IMAGES, SITE } from '@/lib/siteData';

export default function Logo({ light = false, showName = false, className = '' }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 ${className}`} aria-label={SITE.name}>
      <img
        src={IMAGES.logo}
        alt={`${SITE.name} — behavioral health medical billing logo`}
        className={
          light
            ? 'h-11 w-auto max-w-[200px] rounded-md bg-white object-contain object-left p-1.5'
            : showName
              ? 'h-10 w-auto max-w-[120px] object-contain object-left sm:h-12 sm:max-w-[180px]'
              : 'h-12 w-auto max-w-[200px] object-contain object-left sm:h-14'
        }
      />
      {showName && (
        <span
          className={`flex flex-col leading-tight ${
            light ? 'text-white' : 'text-foreground'
          }`}
        >
          <span className="font-display text-base font-semibold tracking-tight sm:text-lg">
            RevMedix
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground sm:text-[11px]">
            Solutions LLC
          </span>
        </span>
      )}
    </Link>
  );
}
