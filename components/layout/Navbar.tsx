'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Ventures', href: '/ventures' },
    { name: 'Innovation Lab', href: '/innovation-lab' },
    { name: 'Team', href: '/team' },
    { name: 'Partnerships', href: '/partnerships' },
    { name: 'Insights', href: '/insights' },
    { name: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-primary shadow-sm group-hover:scale-105 transition-transform bg-white">
            <Image
              src="/logo.jpg"
              alt="LxOrg Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <span className="font-heading font-bold text-xl tracking-tight text-accent group-hover:text-primary transition-colors">
            LxOrg
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? 'text-primary bg-secondaryBg font-semibold'
                  : 'text-gray-600 hover:text-accent hover:bg-gray-100/60'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center space-x-4">
          <Button href="/ventures" variant="primary" className="text-xs">
            Explore Ventures
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-gray-700 hover:text-primary p-2 rounded-lg bg-gray-100 border border-gray-200"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-6 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? 'text-primary bg-secondaryBg font-semibold'
                  : 'text-gray-600 hover:text-accent hover:bg-gray-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2">
            <Button href="/ventures" variant="primary" className="w-full text-xs">
              Explore Ventures
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
