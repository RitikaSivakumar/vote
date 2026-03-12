"use client";

import Link from 'next/link';
import { ShieldCheck, UserPlus, Fingerprint, LayoutDashboard, Vote } from 'lucide-react';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Home', icon: ShieldCheck },
  { href: '/register', label: 'Registration', icon: UserPlus },
  { href: '/eligibility', label: 'Eligibility', icon: Fingerprint },
  { href: '/vote', label: 'Vote Now', icon: Vote },
  { href: '/admin', label: 'Admin', icon: LayoutDashboard },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <ShieldCheck className="h-6 w-6 text-secondary" />
          <span>VoterTrust</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary",
                  isActive ? "text-primary border-b-2 border-primary pb-1 mt-1" : "text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </div>
        
        <div className="md:hidden flex items-center gap-4">
          <Link href="/vote" className="bg-primary text-white p-2 rounded-full shadow-md">
            <Vote className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
