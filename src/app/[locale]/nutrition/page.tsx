import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ChevronRight, Apple, Baby, Pill, AlertTriangle, Utensils } from 'lucide-react';

export default function NutritionPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = useTranslations('nutrition');

  const motherNutrition = [
    { title: 'โปรตีน', desc: 'เนื้อสัตว์ ไข่ ถั่ว นม - ช่วยสร้างเนื้อเยื่อและกล้ามเนื้อ', emoji: '🥩' },
    { title: 'ธาตุเหล็ก', desc: 'ตับ เนื้อแดง ผักใบเขียว - ป้องกันโลหิตจาง', emoji: '🥬' },
    { title: 'แคลเซียม', desc: 'นม โยเกิร์ต ปลาตัวเล็ก - สร้างกระดูกและฟัน', emoji: '🥛' },
    { title: 'กรดโฟลิก', desc: 'ผักใบเขียว ส้ม ถั่ว - สำคัญต่อการพัฒนาสมอง', emoji: '🥗' },
    { title: 'โอเมก้า 3', desc: 'ปลาแซลมอน ปลาทู วอลนัท - พัฒนาสมองและดวงตา', emoji: '🐟' },
  ];

  const foodsToAvoid = [
    { title: 'ปลาที่มีปรอทสูง', desc: 'ปลาฉลาม ปลาอินทรี ปลาทูน่าขนาดใหญ่', icon: '🦈' },
    { title: 'อาหารดิบ', desc: 'ซูชิ ไข่ดิบ เนื้อดิบ อาจมีเชื้อโรค', icon: '🍣' },
    { title: 'แอลกอฮอล์', desc: 'ห้ามดื่มตลอดการตั้งครรภ์', icon: '🍷' },
    { title: 'คาเฟอีน', desc: 'จำกัดไม่เกิน 200 มก./วัน (กาแฟ 1-2 แก้ว)', icon: '☕' },
    { title: 'นมที่ไม่ผ่านการพาสเจอร์ไรส์', desc: 'อาจมีเชื้อลิสทีเรีย', icon: '🧀' },
  ];

  const babyFoodByAge = [
    { age: '0-6 เดือน', food: 'นมแม่หรือนมผง เท่านั้น', color: 'accent' },
    { age: '6-8 เดือน', food: 'ข้าวบด ผักบด ผลไม้บด', color: 'primary' },
    { age: '8-10 เดือน', food: 'อาหารบดหยาบ เนื้อสัตว์บด', color: 'sky' },
    { age: '10-12 เดือน', food: 'อาหารหั่นชิ้นเล็ก finger food', color: 'warm' },
    { age: '1-2 ปี', food: 'อาหารครอบครัว รสชาติอ่อน', color: 'primary' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-16 sm:py-24 gradient-soft overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-warm-200 rounded-full blur-3xl opacity-30" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-primary-200 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="section-container relative z-10">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-primary-600 transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-700">{t('title')}</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">{t('title')}</h1>
          <p className="text-lg sm:text-xl text-gray-600">คู่มือโภชนาการสำหรับคุณแม่และลูกน้อย</p>
        </div>
      </section>

      {/* For Mother */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-accent-100 flex items-center justify-center">
              <Apple className="w-6 h-6 text-accent-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{t('forMother')}</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {motherNutrition.map((item, index) => (
              <div key={index} className="card-soft">
                <div className="text-3xl mb-3">{item.emoji}</div>
                <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Foods to Avoid */}
      <section className="py-16 gradient-soft">
        <div className="section-container">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{t('foodsToAvoid')}</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {foodsToAvoid.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-5 border-2 border-red-100">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Baby */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
              <Baby className="w-6 h-6 text-primary-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{t('forChild')}</h2>
          </div>

          <div className="max-w-3xl">
            <div className="space-y-4">
              {babyFoodByAge.map((item, index) => (
                <div key={index} className={`flex items-center gap-4 p-4 bg-${item.color}-50 rounded-xl border-l-4 border-${item.color}-400`}>
                  <div className={`w-20 text-center font-bold text-${item.color}-600`}>{item.age}</div>
                  <div className="flex-1 text-gray-700">{item.food}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Supplements */}
      <section className="py-16 gradient-soft">
        <div className="section-container">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center">
              <Pill className="w-6 h-6 text-sky-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{t('supplements')}</h2>
          </div>

          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 shadow-soft">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-bold text-gray-800 mb-3">สำหรับคุณแม่ตั้งครรภ์</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-400"></span>
                    กรดโฟลิก 400-800 mcg/วัน
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-400"></span>
                    ธาตุเหล็ก 27 mg/วัน
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-400"></span>
                    แคลเซียม 1,000 mg/วัน
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary-400"></span>
                    วิตามิน D 600 IU/วัน
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-gray-800 mb-3">สำหรับทารกและเด็กเล็ก</h3>
                <ul className="space-y-2 text-gray-600">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent-400"></span>
                    วิตามิน D 400 IU/วัน (0-12 เดือน)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent-400"></span>
                    ธาตุเหล็กเสริม (ตามคำแนะนำแพทย์)
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-warm-50 rounded-xl">
              <p className="text-sm text-warm-700">
                ⚠️ ควรปรึกษาแพทย์ก่อนรับประทานวิตามินเสริมใดๆ เพื่อให้ได้ปริมาณที่เหมาะสม
              </p>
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
