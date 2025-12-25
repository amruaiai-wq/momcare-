import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronRight, Calendar, Heart, Apple,
  Stethoscope, AlertTriangle, Baby, ArrowLeft
} from 'lucide-react';

const trimesterData: Record<string, { number: number; weeks: string; color: string }> = {
  'trimester-1': { number: 1, weeks: '1-12', color: 'accent' },
  'trimester-2': { number: 2, weeks: '13-27', color: 'primary' },
  'trimester-3': { number: 3, weeks: '28-40', color: 'warm' },
};

export async function generateMetadata({
  params: { locale, trimester }
}: {
  params: { locale: string; trimester: string }
}) {
  if (!trimesterData[trimester]) {
    return { title: 'Not Found' };
  }

  const t = await getTranslations({ locale, namespace: 'pregnancy' });
  const key = trimester.replace('-', '') as 'trimester1' | 'trimester2' | 'trimester3';

  return {
    title: `${t(`${key}.title`)} | MomCare+`,
    description: t(`${key}.description`),
  };
}

export function generateStaticParams() {
  return [
    { trimester: 'trimester-1' },
    { trimester: 'trimester-2' },
    { trimester: 'trimester-3' },
  ];
}

export default function TrimesterPage({
  params: { locale, trimester }
}: {
  params: { locale: string; trimester: string }
}) {
  setRequestLocale(locale);
  const t = useTranslations('pregnancy');

  const data = trimesterData[trimester];
  if (!data) {
    notFound();
  }

  const key = trimester.replace('-', '') as 'trimester1' | 'trimester2' | 'trimester3';

  const sections = [
    {
      key: 'whatToDo',
      icon: Calendar,
      items: [
        'ฝากครรภ์และพบแพทย์ตามนัด',
        'ทานวิตามินบำรุงครรภ์ (โฟลิก, ธาตุเหล็ก)',
        'ตรวจสุขภาพตามที่แพทย์แนะนำ',
        'เตรียมของใช้สำหรับลูกน้อย',
      ]
    },
    {
      key: 'bodyChanges',
      icon: Heart,
      items: [
        'แพ้ท้อง คลื่นไส้ อาเจียน',
        'เหนื่อยง่าย อ่อนเพลีย',
        'หน้าอกขยายใหญ่ขึ้น',
        'ปัสสาวะบ่อย',
      ]
    },
    {
      key: 'nutrition',
      icon: Apple,
      items: [
        'ทานอาหารครบ 5 หมู่',
        'เพิ่มโปรตีน นม ไข่',
        'หลีกเลี่ยงอาหารดิบ',
        'ดื่มน้ำ 8-10 แก้ว/วัน',
      ]
    },
    {
      key: 'checkups',
      icon: Stethoscope,
      items: [
        'อัลตราซาวด์ตรวจครรภ์',
        'ตรวจเลือด ปัสสาวะ',
        'วัดความดันโลหิต',
        'ตรวจน้ำหนัก',
      ]
    },
    {
      key: 'warnings',
      icon: AlertTriangle,
      items: [
        'เลือดออกทางช่องคลอด',
        'ปวดท้องรุนแรง',
        'มีไข้สูง',
        'บวมมากผิดปกติ',
      ]
    },
    {
      key: 'babyDevelopment',
      icon: Baby,
      items: [
        'อวัยวะสำคัญเริ่มก่อตัว',
        'หัวใจเริ่มเต้น',
        'แขนขาเริ่มพัฒนา',
        'ระบบประสาทเริ่มทำงาน',
      ]
    },
  ];

  const colorClasses: Record<string, { bg: string; border: string; text: string; light: string }> = {
    accent: { bg: 'bg-accent-500', border: 'border-accent-200', text: 'text-accent-500', light: 'bg-accent-50' },
    primary: { bg: 'bg-primary-500', border: 'border-primary-200', text: 'text-primary-500', light: 'bg-primary-50' },
    warm: { bg: 'bg-warm-500', border: 'border-warm-200', text: 'text-warm-500', light: 'bg-warm-50' },
  };

  const colors = colorClasses[data.color];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className={`relative py-16 sm:py-24 ${colors.light} overflow-hidden`}>
        <div className="absolute inset-0 overflow-hidden">
          <div className={`absolute -top-20 -right-20 w-72 h-72 ${colors.bg} rounded-full blur-3xl opacity-20`} />
          <div className={`absolute -bottom-20 -left-20 w-72 h-72 ${colors.bg} rounded-full blur-3xl opacity-20`} />
        </div>

        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <Link href="/" className="hover:text-primary-600 transition-colors">
                หน้าแรก
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/pregnancy" className="hover:text-primary-600 transition-colors">
                คู่มือตั้งครรภ์
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-700">{t(`${key}.title`)}</span>
            </nav>

            {/* Back button */}
            <Link
              href="/pregnancy"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>กลับไปหน้าคู่มือตั้งครรภ์</span>
            </Link>

            {/* Trimester badge */}
            <div className={`inline-flex items-center gap-2 px-4 py-2 ${colors.light} border ${colors.border} rounded-full mb-4`}>
              <span className={`w-6 h-6 rounded-full ${colors.bg} text-white text-sm font-bold flex items-center justify-center`}>
                {data.number}
              </span>
              <span className="text-sm font-medium text-gray-600">สัปดาห์ที่ {data.weeks}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
              {t(`${key}.title`)}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600">
              {t(`${key}.description`)}
            </p>
          </div>
        </div>
      </section>

      {/* Content Sections */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="grid md:grid-cols-2 gap-6">
            {sections.map((section) => (
              <div
                key={section.key}
                className="p-6 bg-white border border-gray-100 rounded-2xl shadow-soft hover:shadow-soft-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl ${colors.light} flex items-center justify-center`}>
                    <section.icon className={`w-6 h-6 ${colors.text}`} />
                  </div>
                  <h2 className="text-lg font-bold text-gray-800">
                    {t(`sections.${section.key}`)}
                  </h2>
                </div>
                <ul className="space-y-2">
                  {section.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <span className={`${colors.text} mt-1`}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 gradient-soft">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            {data.number > 1 && (
              <Link
                href={`/pregnancy/trimester-${data.number - 1}`}
                className="flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-soft hover:shadow-soft-lg transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>ไตรมาสที่ {data.number - 1}</span>
              </Link>
            )}
            {data.number < 3 && (
              <Link
                href={`/pregnancy/trimester-${data.number + 1}`}
                className="flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-full shadow-soft hover:shadow-soft-lg transition-all ml-auto"
              >
                <span>ไตรมาสที่ {data.number + 1}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}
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
