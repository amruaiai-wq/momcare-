'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      {/* Main footer content */}
      <div className="section-container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white fill-white/50" />
              </div>
              <div>
                <span className="text-xl font-bold text-gray-800">MomCare</span>
                <span className="text-xl font-bold text-primary-500">+</span>
              </div>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              {t('disclaimer')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">เนื้อหา</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/pregnancy" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  {nav('pregnancy')}
                </Link>
              </li>
              <li>
                <Link href="/development" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  {nav('development')}
                </Link>
              </li>
              <li>
                <Link href="/nutrition" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  {nav('nutrition')}
                </Link>
              </li>
              <li>
                <Link href="/self-care" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  {nav('selfCare')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Tools */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">เครื่องมือ</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/tracking" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  {nav('tracking')}
                </Link>
              </li>
              <li>
                <Link href="/tools/hospital-bag" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  กระเป๋าคลอด
                </Link>
              </li>
              <li>
                <Link href="/tools/vaccination" className="text-sm text-gray-600 hover:text-primary-600 transition-colors">
                  ตารางวัคซีน
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">{t('contact')}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4 text-gray-400" />
                <span>hello@momcare.plus</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
                <span>Bangkok, Thailand</span>
              </li>
            </ul>

            {/* Social links placeholder */}
            <div className="mt-4 flex gap-3">
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center hover:bg-primary-100 hover:text-primary-600 transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a 
                href="#" 
                className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center hover:bg-primary-100 hover:text-primary-600 transition-colors"
                aria-label="Line"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.365 9.863c.349 0 .63.285.63.631 0 .345-.281.63-.63.63H17.61v1.125h1.755c.349 0 .63.283.63.63 0 .344-.281.629-.63.629h-2.386c-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63h2.386c.349 0 .63.285.63.63 0 .349-.281.63-.63.63H17.61v1.125h1.755zm-3.855 3.016c0 .27-.174.51-.432.596-.064.021-.133.031-.199.031-.211 0-.391-.09-.51-.25l-2.443-3.317v2.94c0 .344-.279.629-.631.629-.346 0-.626-.285-.626-.629V8.108c0-.27.173-.51.43-.595.06-.023.136-.033.194-.033.195 0 .375.104.495.254l2.462 3.33V8.108c0-.345.282-.63.63-.63.345 0 .63.285.63.63v4.771zm-5.741 0c0 .344-.282.629-.631.629-.345 0-.627-.285-.627-.629V8.108c0-.345.282-.63.627-.63.349 0 .631.285.631.63v4.771zm-2.466.629H4.917c-.345 0-.63-.285-.63-.629V8.108c0-.345.285-.63.63-.63.349 0 .63.285.63.63v4.141h1.756c.348 0 .629.283.629.63 0 .344-.281.629-.629.629M24 10.314C24 4.943 18.615.572 12 .572S0 4.943 0 10.314c0 4.811 4.27 8.842 10.035 9.608.391.082.923.258 1.058.59.12.301.079.766.038 1.08l-.164 1.02c-.045.301-.24 1.186 1.049.645 1.291-.539 6.916-4.078 9.436-6.975C23.176 14.393 24 12.458 24 10.314"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200">
        <div className="section-container py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-500">
              {t('copyright')}
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                {t('privacy')}
              </Link>
              <Link href="/terms" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                {t('terms')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
