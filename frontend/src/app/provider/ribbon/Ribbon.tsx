import * as React from 'react';

import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import RibbonWrapper from './RibbonWrapper';
import Link from 'next/link';
import { RibbonMessage, RibbonMessages } from './JobNotification';
import ThemeToggle from '../theme/ThemeToggle';

interface RibbonProps {
  className?: string;
}
export default function Ribbon({ className }: RibbonProps) {
  return (
    <header
      className={cn(
        'fixed',
        // cyan and sky colors not from css file  from-sky-800  via-cyan-800  to-blue-800
        'bg-linear-to-r from-sky-800  via-cyan-800 to-blue-800  text-brand-blue-50 inset-x-0 z-100 flex h-7  items-center overflow-hidden text-xs',
        className,
      )}
      role="region"
      aria-label="Announcement Ribbon">
      <div className="flex h-full w-full items-center">
        <RibbonWrapper>
          {/* Duplicate set for seamless looping - hidden from screen readers */}
          {[...RibbonMessages, ...RibbonMessages].map(
            (item: RibbonMessage, index: number) => (
              <div
                key={`duplicate-${index}-${index}`}
                aria-hidden="true"
                className="flex h-full shrink-0 justify-center font-mono px-6 font-normal whitespace-nowrap select-none ">
                <ChevronRight
                  size={15}
                  className={cn('bg-tertiary mr-2 rounded-full ')}
                />
                <span>{item.message}</span>
                <Link
                  href={`/notifications?id=${item.id}`}
                  className="ml-3 bg-card text-card-foreground px-1 font-mona  rounded-2xl hover:underline"
                  target="_blank"
                  rel="noopener noreferrer">
                  link{' '}
                </Link>
              </div>
            ),
          )}
        </RibbonWrapper>
        <ThemeToggle className={cn("zoom-105")} />
      </div>
    </header>
  );
}
