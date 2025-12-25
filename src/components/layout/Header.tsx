'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { Menu, X, Globe, ChevronDown, Heart, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { localeNames, type Locale } from '@/i18n';

export function Header() {
  const t = useTranslations('nav');
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const navItems = [
    { key: 'home', href: `/${locale}` },
    { key: 'pregnancy', href: `/${locale}/pregnancy` },
    { key: 'development', href: `/${locale}/development` },
    { key: 'nutrition', href: `/${locale}/nutrition` },
    { key: 'selfCare', href: `/${locale}/self-care` },
    { key: 'tools', href: `/${locale}/tools` },
  ];

  // Get path without locale prefix
  const getLocalizedPath = (targetLocale: Locale) => {
    const segments = pathname.split('/').filter(Boolean);

    // Remove current locale if present
    if (segments[0] === 'th' || segments[0] === 'en') {
      segments.shift();
    }

    // Build new path with locale prefix
    return `/${targetLocale}/${segments.join('/')}`;
  };

  const isActive = (href: string) => {
    const cleanPath = pathname.replace(/^\/(th|en)/, '') || '/';
    if (href === '/') return cleanPath === '/';
    return cleanPath.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-100">
      <div className="section-container">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-soft group-hover:shadow-soft-lg transition-shadow">
              <Heart className="w-5 h-5 text-white fill-white/50" />
            </div>
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-gray-800">MomCare</span>
              <span className="text-xl font-bold text-primary-500">+</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  isActive(item.href)
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                )}
              >
                {t(item.key)}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline">{localeNames[locale]}</span>
                <ChevronDown className={cn('w-3 h-3 transition-transform', langMenuOpen && 'rotate-180')} />
              </button>

              {langMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-10" 
                    onClick={() => setLangMenuOpen(false)} 
                  />
                  <div className="absolute right-0 mt-2 w-36 bg-white rounded-2xl shadow-soft-lg border border-gray-100 overflow-hidden z-20">
                    {(['th', 'en'] as Locale[]).map((lang) => (
                      <Link
                        key={lang}
                        href={getLocalizedPath(lang)}
                        onClick={() => setLangMenuOpen(false)}
                        className={cn(
                          'flex items-center gap-3 px-4 py-3 text-sm transition-colors',
                          locale === lang
                            ? 'bg-primary-50 text-primary-700 font-medium'
                            : 'text-gray-600 hover:bg-gray-50'
                        )}
                      >
                        <span className="text-lg">{lang === 'th' ? '🇹🇭' : '🇬🇧'}</span>
                        <span>{localeNames[lang]}</span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Tracking CTA */}
            <Link
              href={`/${locale}/tracking`}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-full text-sm font-medium hover:bg-primary-600 transition-colors shadow-soft"
            >
              <User className="w-4 h-4" />
              <span>{t('tracking')}</span>
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <nav className="section-container py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'block px-4 py-3 rounded-xl text-base font-medium transition-colors',
                  isActive(item.href)
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100'
                )}
              >
                {t(item.key)}
              </Link>
            ))}
            
            <div className="pt-4 border-t border-gray-100 mt-4">
              <Link
                href={`/${locale}/tracking`}
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full text-center btn-primary"
              >
                {t('tracking')}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
