'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Map, User, Users, Utensils, Calendar, Palette, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Logo } from './logo';
import { UserButton } from './user-button';

const navItems = [
  { href: '/explore', label: 'Explore', icon: Map },
  { href: '/itinerary', label: 'Itinerary', icon: Wand2 },
  { href: '/passport', label: 'Passport', icon: User },
  { href: '/guides', label: 'Guides', icon: Users },
  { href: '/foods', label: 'Foods', icon: Utensils },
  { href: '/events', label: 'Events', icon: Calendar },
  { href: '/culture', label: 'Culture', icon: Palette },
];

export function AppSidebar({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();

  if (isMobile) {
    return (
      <TooltipProvider>
        <div className="flex w-full justify-around">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Tooltip key={item.label}>
              <TooltipTrigger asChild>
                <Link
                  href={item.href}
                  className={cn(
                    'flex flex-col items-center justify-center h-full text-muted-foreground transition-colors hover:text-primary w-full pt-2 pb-1',
                    isActive && 'text-primary'
                  )}
                >
                  <item.icon className="h-5 w-5" />
                  <span className="text-xs mt-1 truncate">{item.label}</span>
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
        </div>
      </TooltipProvider>
    );
  }

  return (
    <div className="flex h-full flex-col border-r bg-card p-4">
      <Link href="/explore" className="mb-8 flex items-center justify-center">
        <Logo className="text-3xl" />
      </Link>
      <nav className="flex flex-col space-y-2">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex items-center rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
                isActive && 'bg-primary text-accent-foreground'
              )}
            >
              <item.icon className="mr-3 h-5 w-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto">
        <UserButton />
      </div>
    </div>
  );
}
