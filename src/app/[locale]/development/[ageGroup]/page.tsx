import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ChevronRight, Baby, Brain, MessageCircle,
  Hand, Moon, ArrowLeft, ArrowRight, CheckCircle2
} from 'lucide-react';

const ageGroupData: Record<string, { key: string; months: string; emoji: string; label: string }> = {
  'newborn': { key: 'newborn', months: '0-1', emoji: '👶', label: 'แรกเกิด' },
  '1-3-months': { key: '1-3months', months: '1-3', emoji: '🍼', label: '1-3 เดือน' },
  '4-6-months': { key: '4-6months', months: '4-6', emoji: '🧒', label: '4-6 เดือน' },
  '7-12-months': { key: '7-12months', months: '7-12', emoji: '🚼', label: '7-12 เดือน' },
  '1-2-years': { key: '1-2years', months: '12-24', emoji: '🧒', label: '1-2 ปี' },
  '2-3-years': { key: '2-3years', months: '24-36', emoji: '👦', label: '2-3 ปี' },
  '3-4-years': { key: '3-4years', months: '36-48', emoji: '🧒', label: '3-4 ปี' },
  '4-5-years': { key: '4-5years', months: '48-60', emoji: '👧', label: '4-5 ปี' },
  '5-6-years': { key: '5-6years', months: '60-72', emoji: '🧒', label: '5-6 ปี' },
};

const ageGroupOrder = [
  'newborn', '1-3-months', '4-6-months', '7-12-months',
  '1-2-years', '2-3-years', '3-4-years', '4-5-years', '5-6-years'
];

// Development milestones data for each age group
const milestonesData: Record<string, {
  physical: string[];
  cognitive: string[];
  speech: string[];
  motor: string[];
  sleep: string[];
}> = {
  'newborn': {
    physical: ['น้ำหนักเพิ่มขึ้น 150-200 กรัม/สัปดาห์', 'ยกศีรษะได้เล็กน้อยเมื่อคว่ำ', 'จับมือกำแน่น'],
    cognitive: ['ตอบสนองต่อเสียงดัง', 'จ้องหน้าได้ในระยะ 20-30 ซม.', 'รู้จักกลิ่นแม่'],
    speech: ['ร้องไห้เพื่อสื่อสาร', 'เริ่มส่งเสียงอือ อา', 'หยุดร้องเมื่อได้ยินเสียงแม่'],
    motor: ['กำมือเมื่อถูกสัมผัส', 'ขยับแขนขาไม่มีทิศทาง', 'มี Reflex ต่างๆ'],
    sleep: ['นอน 16-18 ชั่วโมง/วัน', 'ตื่นทุก 2-3 ชั่วโมง', 'ยังไม่มี pattern การนอน'],
  },
  '1-3-months': {
    physical: ['ศีรษะตั้งตรงได้นานขึ้น', 'ยกอกขึ้นเมื่อนอนคว่ำ', 'ผลักขาเมื่อวางบนพื้น'],
    cognitive: ['ยิ้มตอบ', 'ติดตามวัตถุด้วยสายตา', 'จดจำใบหน้าคุ้นเคย'],
    speech: ['ส่งเสียงอ้อแอ้', 'หัวเราะ', 'ส่งเสียงตอบเมื่อพูดด้วย'],
    motor: ['เอื้อมมือจับของ', 'นำมือเข้าปาก', 'จับของได้ชั่วคราว'],
    sleep: ['นอน 14-17 ชั่วโมง/วัน', 'เริ่มนอนยาวขึ้นในตอนกลางคืน', 'งีบ 3-4 ครั้ง/วัน'],
  },
  '4-6-months': {
    physical: ['นั่งได้โดยมีการพยุง', 'พลิกคว่ำ-หงายได้', 'รับน้ำหนักบนขาได้'],
    cognitive: ['รู้จักชื่อตัวเอง', 'เริ่มเข้าใจ cause-effect', 'สนใจสิ่งรอบตัว'],
    speech: ['ส่งเสียงพยางค์เดียว บา มา ดา', 'สื่อสารด้วยเสียงหลากหลาย', 'เลียนเสียง'],
    motor: ['จับของส่งมือได้', 'ใช้มือกวาดจับของ', 'เขย่าของเล่น'],
    sleep: ['นอน 12-16 ชั่วโมง/วัน', 'นอนกลางคืนยาว 6-8 ชม.', 'งีบ 2-3 ครั้ง/วัน'],
  },
  '7-12-months': {
    physical: ['นั่งได้เอง', 'คลานหรือเกาะเดิน', 'ยืนเกาะได้'],
    cognitive: ['เข้าใจคำง่ายๆ', 'หาของที่ซ่อน', 'เลียนแบบท่าทาง'],
    speech: ['พูดคำแรก มาม๊า ป๊าป๊า', 'เข้าใจคำสั่งง่ายๆ', 'ชี้สิ่งที่ต้องการ'],
    motor: ['หยิบของด้วยนิ้วโป้งและชี้', 'โยนของ', 'ถือถ้วยดื่มน้ำ'],
    sleep: ['นอน 12-15 ชั่วโมง/วัน', 'นอนกลางคืน 10-12 ชม.', 'งีบ 2 ครั้ง/วัน'],
  },
  '1-2-years': {
    physical: ['เดินได้เอง', 'ปีนขึ้นลงได้', 'วิ่งได้'],
    cognitive: ['รู้จักส่วนต่างๆ ของร่างกาย', 'เล่นสมมุติ', 'จับคู่รูปร่าง'],
    speech: ['พูดได้ 50-200 คำ', 'พูดประโยค 2 คำ', 'เข้าใจคำสั่ง 2 ขั้นตอน'],
    motor: ['ขีดเขียน', 'ต่อบล็อก 3-4 ชั้น', 'เปิดหน้าหนังสือ'],
    sleep: ['นอน 11-14 ชั่วโมง/วัน', 'งีบ 1-2 ครั้ง/วัน', 'เริ่มมี routine การนอน'],
  },
  '2-3-years': {
    physical: ['กระโดดได้', 'ขึ้นบันไดสลับเท้า', 'เตะบอล'],
    cognitive: ['แยกสี 3-4 สี', 'นับ 1-10', 'จำชื่อเพื่อนได้'],
    speech: ['พูดประโยค 3-4 คำ', 'ถามคำถาม', 'เล่าเรื่องได้'],
    motor: ['วาดวงกลม', 'ใช้กรรไกร', 'ติดกระดุม'],
    sleep: ['นอน 11-13 ชั่วโมง/วัน', 'งีบ 1 ครั้ง/วัน', 'อาจเริ่มเลิกงีบกลางวัน'],
  },
  '3-4-years': {
    physical: ['ขี่จักรยาน 3 ล้อ', 'กระโดดขาเดียว', 'ขึ้นลงบันไดคล่อง'],
    cognitive: ['รู้จักตัวเลข ตัวอักษร', 'เข้าใจเวลา', 'แยกแยะขนาด'],
    speech: ['พูดประโยคยาว', 'เล่าเรื่องมีลำดับ', 'ถามทำไม อะไร'],
    motor: ['วาดรูปคน', 'ตัดกระดาษตามเส้น', 'แต่งตัวเอง'],
    sleep: ['นอน 10-13 ชั่วโมง/วัน', 'หลายคนเลิกงีบกลางวัน', 'นอนกลางคืน 10-12 ชม.'],
  },
  '4-5-years': {
    physical: ['กระโดดข้ามสิ่งกีดขวาง', 'เดินบนขอบได้', 'จับลูกบอลได้'],
    cognitive: ['นับเลข 1-20', 'รู้จักวันในสัปดาห์', 'เข้าใจกฎกติกา'],
    speech: ['เล่าเรื่องซับซ้อน', 'ใช้ประโยคถูกหลักไวยากรณ์', 'รู้จักตัวอักษร'],
    motor: ['เขียนชื่อตัวเอง', 'ใช้กรรไกรคล่อง', 'ผูกเชือกรองเท้า'],
    sleep: ['นอน 10-12 ชั่วโมง/วัน', 'ส่วนใหญ่ไม่ต้องงีบ', 'นอนกลางคืนต่อเนื่อง'],
  },
  '5-6-years': {
    physical: ['ขี่จักรยาน 2 ล้อ', 'ว่ายน้ำเบื้องต้น', 'เล่นกีฬาได้'],
    cognitive: ['อ่านคำง่ายๆ', 'บวกลบเลขง่าย', 'เข้าใจมุมมองผู้อื่น'],
    speech: ['เล่าเรื่องอดีต-อนาคต', 'อธิบายความหมายคำ', 'พูดชัดเจน'],
    motor: ['เขียนตัวอักษร ตัวเลข', 'วาดรูปละเอียด', 'ใช้มีดส้อม'],
    sleep: ['นอน 9-12 ชั่วโมง/วัน', 'ตื่นนอนเอง', 'มี routine ชัดเจน'],
  },
};

export async function generateMetadata({
  params: { locale, ageGroup }
}: {
  params: { locale: string; ageGroup: string }
}) {
  if (!ageGroupData[ageGroup]) {
    return { title: 'Not Found' };
  }

  const t = await getTranslations({ locale, namespace: 'development' });
  const data = ageGroupData[ageGroup];

  return {
    title: `พัฒนาการเด็ก ${data.label} | MomCare+`,
    description: `คู่มือพัฒนาการเด็ก ${data.label} (${data.months} เดือน) - ด้านร่างกาย สติปัญญา ภาษา และการเคลื่อนไหว`,
  };
}

export function generateStaticParams() {
  return Object.keys(ageGroupData).map((ageGroup) => ({ ageGroup }));
}

export default function AgeGroupPage({
  params: { locale, ageGroup }
}: {
  params: { locale: string; ageGroup: string }
}) {
  setRequestLocale(locale);
  const t = useTranslations('development');

  const data = ageGroupData[ageGroup];
  if (!data) {
    notFound();
  }

  const milestones = milestonesData[ageGroup];
  const currentIndex = ageGroupOrder.indexOf(ageGroup);
  const prevGroup = currentIndex > 0 ? ageGroupOrder[currentIndex - 1] : null;
  const nextGroup = currentIndex < ageGroupOrder.length - 1 ? ageGroupOrder[currentIndex + 1] : null;

  const categories = [
    { key: 'physical', icon: Baby, color: 'primary', label: 'พัฒนาการด้านร่างกาย' },
    { key: 'cognitive', icon: Brain, color: 'accent', label: 'พัฒนาการด้านสติปัญญา' },
    { key: 'speech', icon: MessageCircle, color: 'sky', label: 'พัฒนาการด้านภาษา' },
    { key: 'motor', icon: Hand, color: 'warm', label: 'พัฒนาการด้านกล้ามเนื้อ' },
    { key: 'sleep', icon: Moon, color: 'purple', label: 'การนอนหลับ' },
  ];

  const colorClasses: Record<string, { bg: string; text: string; light: string }> = {
    primary: { bg: 'bg-primary-500', text: 'text-primary-500', light: 'bg-primary-50' },
    accent: { bg: 'bg-accent-500', text: 'text-accent-500', light: 'bg-accent-50' },
    sky: { bg: 'bg-sky-500', text: 'text-sky-500', light: 'bg-sky-50' },
    warm: { bg: 'bg-warm-500', text: 'text-warm-500', light: 'bg-warm-50' },
    purple: { bg: 'bg-purple-500', text: 'text-purple-500', light: 'bg-purple-50' },
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 gradient-soft overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-primary-200 rounded-full blur-3xl opacity-30" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-sky-200 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="section-container relative z-10">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
              <Link href="/" className="hover:text-primary-600 transition-colors">
                หน้าแรก
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/development" className="hover:text-primary-600 transition-colors">
                คู่มือพัฒนาการเด็ก
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-gray-700">{data.label}</span>
            </nav>

            {/* Back button */}
            <Link
              href="/development"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 transition-colors mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>กลับไปหน้าพัฒนาการเด็ก</span>
            </Link>

            {/* Age badge */}
            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl">{data.emoji}</span>
              <div className="px-4 py-2 bg-white/80 backdrop-blur rounded-full shadow-soft">
                <span className="text-sm font-medium text-gray-600">{data.months} เดือน</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
              พัฒนาการเด็ก {data.label}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600">
              เรียนรู้พัฒนาการที่คาดหวังและวิธีส่งเสริมพัฒนาการลูกน้อยของคุณ
            </p>
          </div>
        </div>
      </section>

      {/* Milestones Section */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">พัฒนาการที่คาดหวัง</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => {
              const colors = colorClasses[cat.color];
              const items = milestones[cat.key as keyof typeof milestones];

              return (
                <div
                  key={cat.key}
                  className={`p-6 rounded-2xl ${colors.light} border border-gray-100`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center`}>
                      <cat.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-bold text-gray-800">{cat.label}</h3>
                  </div>

                  <ul className="space-y-3">
                    {items.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle2 className={`w-5 h-5 ${colors.text} flex-shrink-0 mt-0.5`} />
                        <span className="text-gray-600 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-16 gradient-soft">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl p-8 shadow-soft">
              <h3 className="text-xl font-bold text-gray-800 mb-4">💡 วิธีส่งเสริมพัฒนาการ</h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>พูดคุยและอ่านหนังสือให้ลูกฟังทุกวัน</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>เล่นกับลูกอย่างมีปฏิสัมพันธ์ ไม่ใช่แค่ให้ดูจอ</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>ให้โอกาสลูกได้สำรวจและเรียนรู้ด้วยตัวเอง</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary-500 mt-1">•</span>
                  <span>ชื่นชมความพยายามของลูก ไม่ใช่แค่ผลลัพธ์</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Red Flags Section */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-red-50 border border-red-100 rounded-3xl p-8">
              <h3 className="text-xl font-bold text-red-800 mb-4">🚨 สัญญาณเตือนที่ควรปรึกษาแพทย์</h3>
              <ul className="space-y-3 text-red-700">
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>พัฒนาการถดถอย หรือสูญเสียทักษะที่เคยทำได้</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>ไม่สบตา ไม่ตอบสนองต่อชื่อตัวเอง</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>พัฒนาการช้ากว่าเกณฑ์มาก</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">•</span>
                  <span>มีพฤติกรรมซ้ำๆ ผิดปกติ</span>
                </li>
              </ul>
              <p className="mt-4 text-sm text-red-600">
                หากพบสัญญาณเหล่านี้ ควรปรึกษากุมารแพทย์เพื่อประเมินพัฒนาการ
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-12 gradient-soft">
        <div className="section-container">
          <div className="flex flex-col sm:flex-row justify-between gap-4">
            {prevGroup && (
              <Link
                href={`/development/${prevGroup}`}
                className="flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-soft hover:shadow-soft-lg transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{ageGroupData[prevGroup].label}</span>
              </Link>
            )}
            {nextGroup && (
              <Link
                href={`/development/${nextGroup}`}
                className="flex items-center gap-2 px-6 py-3 bg-primary-500 text-white rounded-full shadow-soft hover:shadow-soft-lg transition-all ml-auto"
              >
                <span>{ageGroupData[nextGroup].label}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-primary-500">
        <div className="section-container text-center">
          <h2 className="text-2xl font-bold text-white mb-4">ติดตามพัฒนาการลูกน้อย</h2>
          <p className="text-primary-100 mb-6">บันทึกและติดตามพัฒนาการลูกของคุณได้ฟรี</p>
          <Link
            href="/tracking"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-full shadow-soft hover:shadow-soft-lg transition-all"
          >
            <Baby className="w-5 h-5" />
            เริ่มติดตามเลย
          </Link>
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
