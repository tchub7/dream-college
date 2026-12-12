'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';

type ThemeToggleProps = Omit<
  React.ComponentProps<typeof Switch>,
  'checked' | 'onCheckedChange'
>;

export default function ThemeToggle({ className, ...props }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = React.useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-[16.6px] w-7 rounded-full bg-input/60 opacity-50"
      />
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <div className="inline-flex items-center gap-2">
      <Sun
        className={cn(
          'size-4 transition-colors duration-300',
          !isDark ? 'text-primary' : 'text-muted-foreground',
        )}
      />
      <Switch
        {...props}
        checked={isDark}
        onCheckedChange={(checked) => {
          setTheme(checked ? 'dark' : 'light');
        }}
        aria-label="Toggle dark and light mode"
        className={cn(
          'data-checked:bg-primary data-unchecked:bg-input',
          className,
        )}
      />
      <Moon
        className={cn(
          'size-4 transition-colors duration-300',
          isDark ? 'text-primary' : 'text-muted-foreground',
        )}
      />
    </div>
  );
}
