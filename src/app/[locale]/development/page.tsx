import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ChevronRight, Baby, Brain, MessageCircle, Hand, Moon } from 'lucide-react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const t = await getTranslations({ locale, namespace: 'development' });
  return {
    title: `${t('title')} | MomCare+`,
    description: t('subtitle'),
  };
}

export default function DevelopmentPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = useTranslations('development');

  const ageGroups = [
    { key: 'newborn', months: '0-1', color: 'accent', emoji: '👶' },
    { key: '1-3months', months: '1-3', color: 'pink', emoji: '🍼' },
    { key: '4-6months', months: '4-6', color: 'primary', emoji: '🧒' },
    { key: '7-12months', months: '7-12', color: 'sky', emoji: '🚼' },
    { key: '1-2years', months: '12-24', color: 'warm', emoji: '🧒' },
    { key: '2-3years', months: '24-36', color: 'primary', emoji: '👦' },
    { key: '3-4years', months: '36-48', color: 'sky', emoji: '🧒' },
    { key: '4-5years', months: '48-60', color: 'accent', emoji: '👧' },
    { key: '5-6years', months: '60-72', color: 'warm', emoji: '🧒' },
  ];

  const categories = [
    { key: 'physical', icon: Baby, color: 'primary' },
    { key: 'cognitive', icon: Brain, color: 'accent' },
    { key: 'speech', icon: MessageCircle, color: 'sky' },
    { key: 'motor', icon: Hand, color: 'warm' },
    { key: 'sleep', icon: Moon, color: 'purple' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-16 sm:py-24 gradient-soft overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary-200 rounded-full blur-3xl opacity-30" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-sky-200 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="section-container relative z-10">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-primary-600 transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-700">{t('title')}</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">{t('title')}</h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl">{t('subtitle')}</p>
        </div>
      </section>

      {/* Age Groups Grid */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">เลือกช่วงอายุ</h2>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {ageGroups.map((group, index) => (
              <Link
                key={group.key}
                href={`/development/${group.key.replace('months', '-months').replace('years', '-years')}`}
                className="group p-5 bg-white border-2 border-gray-100 rounded-2xl hover:border-primary-300 hover:shadow-soft-lg hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-3">{group.emoji}</div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">
                  {t(`ageGroups.${group.key}`)}
                </h3>
                <p className="text-xs text-gray-500">{group.months} เดือน</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 gradient-soft">
        <div className="section-container">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">หมวดหมู่พัฒนาการ</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <div key={cat.key} className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-soft">
                <div className={`w-10 h-10 rounded-lg bg-${cat.color}-100 flex items-center justify-center`}>
                  <cat.icon className={`w-5 h-5 text-${cat.color}-500`} />
                </div>
                <span className="font-medium text-gray-700 text-sm">{t(`categories.${cat.key}`)}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-warm-50 to-accent-50 rounded-3xl p-8">
              <h3 className="text-xl font-bold text-gray-800 mb-4">💡 สิ่งที่ควรรู้</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>เด็กแต่ละคนพัฒนาในจังหวะที่ต่างกัน อย่ากังวลหากลูกพัฒนาช้ากว่าเล็กน้อย</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>หากพบสัญญาณพัฒนาการล่าช้า (Red Flags) ควรปรึกษากุมารแพทย์</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>การเล่นและการพูดคุยกับลูกเป็นสิ่งสำคัญที่สุดในการกระตุ้นพัฒนาการ</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-primary-500">
        <div className="section-container text-center">
          <h2 className="text-2xl font-bold text-white mb-4">เริ่มติดตามพัฒนาการลูกน้อย</h2>
          <p className="text-primary-100 mb-6">บันทึกและติดตามพัฒนาการลูกของคุณได้ฟรี</p>
          <Link href="/tracking" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-full shadow-soft hover:shadow-soft-lg transition-all">
            <Baby className="w-5 h-5" />
            เริ่มติดตามเลย
          </Link>
        </div>
      </section>
    </div>
  );
}
