import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import {
  Baby, Heart, ClipboardList, Sparkles,
  ArrowRight, Calendar, Apple, BookHeart
} from 'lucide-react';

// Metadata
export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    title: t('title'),
    description: t('description'),
  };
}

export default function HomePage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = useTranslations('home');
  const nav = useTranslations('nav');
  
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center gradient-soft">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200 rounded-full blur-3xl opacity-30 animate-float" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-200 rounded-full blur-3xl opacity-30 animate-float animation-delay-300" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-warm-200 rounded-full blur-3xl opacity-20" />
        </div>
        
        <div className="section-container relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text content */}
            <div className="text-center lg:text-left animate-slide-up">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-800 leading-tight">
                <span className="text-primary-600">{t('hero.title')}</span>
                <br />
                <span className="text-accent-500">{t('hero.subtitle')}</span>
              </h1>
              
              <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-xl mx-auto lg:mx-0 text-balance">
                {t('hero.description')}
              </p>
              
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/tracking" className="btn-primary group">
                  <Baby className="w-5 h-5 mr-2" />
                  {t('hero.ctaTrack')}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/pregnancy" className="btn-secondary">
                  {t('hero.ctaBrowse')}
                </Link>
              </div>
            </div>
            
            {/* Hero illustration placeholder */}
            <div className="relative animate-fade-in animation-delay-200">
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                {/* Soft circular background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-100 via-accent-100 to-warm-100 rounded-full animate-pulse-soft" />
                
                {/* Icon composition */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {/* Central heart */}
                    <div className="w-32 h-32 bg-white rounded-full shadow-soft-lg flex items-center justify-center glow-primary">
                      <Heart className="w-16 h-16 text-accent-400 fill-accent-200" />
                    </div>
                    
                    {/* Orbiting icons */}
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full shadow-soft flex items-center justify-center animate-float">
                      <Baby className="w-8 h-8 text-primary-500" />
                    </div>
                    <div className="absolute top-1/2 -right-10 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-soft flex items-center justify-center animate-float animation-delay-200">
                      <Apple className="w-7 h-7 text-warm-500" />
                    </div>
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-14 h-14 bg-white rounded-full shadow-soft flex items-center justify-center animate-float animation-delay-400">
                      <ClipboardList className="w-7 h-7 text-sky-500" />
                    </div>
                    <div className="absolute top-1/2 -left-10 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-soft flex items-center justify-center animate-float animation-delay-300">
                      <Sparkles className="w-7 h-7 text-accent-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-12">
            {t('timeline.title')}
          </h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute top-6 left-0 right-0 h-1 bg-gray-200 hidden sm:block" />
            
            {/* Timeline items */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-0">
              {[
                { key: 'pregnancy', icon: Calendar, color: 'accent', href: '/pregnancy' },
                { key: 'newborn', icon: Baby, color: 'primary', href: '/development/newborn' },
                { key: 'infant', icon: Baby, color: 'sky', href: '/development/7-12-months' },
                { key: 'toddler', icon: Baby, color: 'warm', href: '/development/1-2-years' },
                { key: 'preschool', icon: Baby, color: 'primary', href: '/development/3-4-years' },
              ].map((item, index) => (
                <Link 
                  key={item.key}
                  href={item.href}
                  className="group flex flex-col items-center text-center"
                >
                  {/* Dot */}
                  <div className={`
                    relative z-10 w-12 h-12 rounded-full bg-${item.color}-100 
                    flex items-center justify-center mb-3
                    group-hover:bg-${item.color}-200 group-hover:scale-110
                    transition-all duration-300
                  `}>
                    <item.icon className={`w-6 h-6 text-${item.color}-500`} />
                  </div>
                  
                  {/* Label */}
                  <span className="text-sm sm:text-base font-medium text-gray-700 group-hover:text-gray-900 transition-colors">
                    {t(`timeline.${item.key}`)}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 gradient-soft">
        <div className="section-container">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 mb-4">
            {t('features.title')}
          </h2>
          
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { key: 'tracking', icon: Baby, color: 'primary', href: '/tracking' },
              { key: 'nutrition', icon: Apple, color: 'warm', href: '/nutrition' },
              { key: 'checklists', icon: ClipboardList, color: 'sky', href: '/tools' },
              { key: 'selfcare', icon: BookHeart, color: 'accent', href: '/self-care' },
            ].map((feature, index) => (
              <Link 
                key={feature.key}
                href={feature.href}
                className="card-soft group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon */}
                <div className={`
                  w-14 h-14 rounded-2xl bg-${feature.color}-100 
                  flex items-center justify-center mb-4
                  group-hover:bg-${feature.color}-200 transition-colors
                `}>
                  <feature.icon className={`w-7 h-7 text-${feature.color}-500`} />
                </div>
                
                {/* Title */}
                <h3 className="text-lg font-bold text-gray-800 mb-2">
                  {t(`features.${feature.key}.title`)}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">
                  {t(`features.${feature.key}.description`)}
                </p>
                
                {/* Arrow */}
                <div className="mt-4 flex items-center text-primary-500 font-medium text-sm group-hover:text-primary-600">
                  <span>เรียนรู้เพิ่มเติม</span>
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-gray-50 border-t border-gray-200">
        <div className="section-container">
          <p className="text-center text-sm text-gray-500">
            ⚕️ {t('disclaimer')}
          </p>
        </div>
      </section>
    </div>
  );
}
