import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import {
  Calendar, Heart, Apple, Stethoscope,
  AlertTriangle, Baby, ArrowRight, ChevronRight
} from 'lucide-react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'pregnancy' });

  return {
    title: `${t('title')} | MomCare+`,
    description: t('subtitle'),
  };
}

export default function PregnancyPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = useTranslations('pregnancy');
  
  const trimesters = [
    {
      key: 'trimester1',
      number: 1,
      color: 'accent',
      bgColor: 'bg-accent-50',
      iconColor: 'text-accent-500',
      borderColor: 'border-accent-200',
      href: '/pregnancy/trimester-1',
    },
    {
      key: 'trimester2',
      number: 2,
      color: 'primary',
      bgColor: 'bg-primary-50',
      iconColor: 'text-primary-500',
      borderColor: 'border-primary-200',
      href: '/pregnancy/trimester-2',
    },
    {
      key: 'trimester3',
      number: 3,
      color: 'warm',
      bgColor: 'bg-warm-50',
      iconColor: 'text-warm-500',
      borderColor: 'border-warm-200',
      href: '/pregnancy/trimester-3',
    },
  ];

  const sections = [
    { key: 'whatToDo', icon: Calendar },
    { key: 'bodyChanges', icon: Heart },
    { key: 'nutrition', icon: Apple },
    { key: 'checkups', icon: Stethoscope },
    { key: 'warnings', icon: AlertTriangle },
    { key: 'babyDevelopment', icon: Baby },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 gradient-soft overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-accent-200 rounded-full blur-3xl opacity-30" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-primary-200 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <Link href="/" className="hover:text-primary-600 transition-colors">
                หน้าแรก
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-700">{t('title')}</span>
            </nav>

            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
              {t('title')}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600">
              {t('subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Trimesters Grid */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="grid md:grid-cols-3 gap-6">
            {trimesters.map((trimester, index) => (
              <Link
                key={trimester.key}
                href={trimester.href}
                className={`
                  relative group p-6 rounded-3xl border-2 ${trimester.borderColor} ${trimester.bgColor}
                  hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-300
                `}
              >
                {/* Trimester number badge */}
                <div className={`
                  absolute -top-4 left-6 w-10 h-10 rounded-full bg-white shadow-soft
                  flex items-center justify-center font-bold ${trimester.iconColor}
                `}>
                  {trimester.number}
                </div>

                <div className="mt-4">
                  <h2 className="text-xl font-bold text-gray-800 mb-2">
                    {t(`${trimester.key}.title`)}
                  </h2>
                  <p className="text-sm font-medium text-gray-500 mb-3">
                    {t(`${trimester.key}.weeks`)}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {t(`${trimester.key}.description`)}
                  </p>

                  {/* Arrow */}
                  <div className="flex items-center text-primary-500 font-medium text-sm group-hover:text-primary-600">
                    <span>ดูรายละเอียด</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Content Sections Preview */}
      <section className="py-16 gradient-soft">
        <div className="section-container">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 text-center">
            เนื้อหาในแต่ละไตรมาส
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sections.map((section, index) => (
              <div
                key={section.key}
                className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-soft"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <section.icon className="w-6 h-6 text-primary-500" />
                </div>
                <span className="font-medium text-gray-700">
                  {t(`sections.${section.key}`)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-accent-50 to-warm-50 rounded-3xl p-8 sm:p-12">
              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-white shadow-soft flex items-center justify-center flex-shrink-0">
                  <Heart className="w-8 h-8 text-accent-500 fill-accent-200" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    เคล็ดลับสำหรับคุณแม่ตั้งครรภ์
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-primary-500 mt-1">•</span>
                      <span>พักผ่อนให้เพียงพอ นอนหลับวันละ 7-9 ชั่วโมง</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-500 mt-1">•</span>
                      <span>ทานวิตามินบำรุงครรภ์ตามที่แพทย์แนะนำ</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-500 mt-1">•</span>
                      <span>ดื่มน้ำให้เพียงพอ อย่างน้อย 8-10 แก้วต่อวัน</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary-500 mt-1">•</span>
                      <span>ไปพบแพทย์ตามนัดหมายอย่างสม่ำเสมอ</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-gray-50 border-t border-gray-200">
        <div className="section-container">
          <p className="text-center text-sm text-gray-500">
            ⚕️ ข้อมูลในหน้านี้มีไว้เพื่อการศึกษาเท่านั้น ไม่ใช่คำแนะนำทางการแพทย์ กรุณาปรึกษาแพทย์เสมอ
          </p>
        </div>
      </section>
    </div>
  );
}
