import { useTranslations } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { ChevronRight, Heart, Brain, Moon, Sparkles, Phone, Users } from 'lucide-react';

export default function SelfCarePage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = useTranslations('selfCare');

  const postpartumTips = [
    { title: 'พักผ่อนให้เพียงพอ', desc: 'นอนเมื่อลูกนอน อย่าพยายามทำทุกอย่างคนเดียว', icon: '😴' },
    { title: 'รับประทานอาหารดี', desc: 'กินอาหารที่มีประโยชน์ ดื่มน้ำเยอะๆ โดยเฉพาะถ้าให้นมลูก', icon: '🥗' },
    { title: 'ขอความช่วยเหลือ', desc: 'อย่าอายที่จะขอให้คนรอบข้างช่วย ทุกคนต้องการความช่วยเหลือ', icon: '🤝' },
    { title: 'เคลื่อนไหวร่างกาย', desc: 'เดินเบาๆ หรือออกกำลังกายเบาๆ เมื่อพร้อม (ปรึกษาแพทย์ก่อน)', icon: '🚶‍♀️' },
  ];

  const mentalHealthSigns = [
    { title: 'Baby Blues', desc: 'อารมณ์แปรปรวน ร้องไห้ง่าย มักหายภายใน 2 สัปดาห์', severity: 'mild' },
    { title: 'ภาวะซึมเศร้าหลังคลอด', desc: 'รู้สึกเศร้า สิ้นหวัง นานกว่า 2 สัปดาห์ ควรปรึกษาแพทย์', severity: 'moderate' },
    { title: 'วิตกกังวลรุนแรง', desc: 'กังวลเรื่องลูกมากเกินไป นอนไม่หลับ หายใจลำบาก', severity: 'moderate' },
  ];

  const selfCareActivities = [
    { title: 'อาบน้ำอุ่นๆ', time: '15 นาที', icon: '🛁' },
    { title: 'อ่านหนังสือ', time: '20 นาที', icon: '📖' },
    { title: 'คุยกับเพื่อน', time: '30 นาที', icon: '📞' },
    { title: 'ทำสมาธิหรือหายใจลึกๆ', time: '10 นาที', icon: '🧘‍♀️' },
    { title: 'เดินเล่นกลางแจ้ง', time: '15 นาที', icon: '🌳' },
    { title: 'ดูซีรีส์ที่ชอบ', time: '30 นาที', icon: '📺' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-br from-accent-50 via-white to-warm-50 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-accent-200 rounded-full blur-3xl opacity-30" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-warm-200 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="section-container relative z-10">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-primary-600 transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-700">{t('title')}</span>
          </nav>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-accent-100 flex items-center justify-center">
              <Heart className="w-7 h-7 text-accent-500 fill-accent-200" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-800">{t('title')}</h1>
          </div>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl">
            การดูแลตัวเองเป็นสิ่งสำคัญ เพราะเมื่อคุณแม่สบายใจ ลูกน้อยก็จะมีความสุข
          </p>
        </div>
      </section>

      {/* Postpartum Recovery */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-primary-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{t('postpartum')}</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {postpartumTips.map((tip, index) => (
              <div key={index} className="card-soft flex gap-4">
                <div className="text-3xl">{tip.icon}</div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">{tip.title}</h3>
                  <p className="text-sm text-gray-600">{tip.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mental Health */}
      <section className="py-16 gradient-soft">
        <div className="section-container">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-sky-100 flex items-center justify-center">
              <Brain className="w-6 h-6 text-sky-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">{t('mentalHealth')}</h2>
          </div>

          <div className="max-w-3xl">
            <p className="text-gray-600 mb-6">
              อารมณ์แปรปรวนหลังคลอดเป็นเรื่องปกติ แต่ถ้าอาการรุนแรงหรือนานผิดปกติ ควรปรึกษาแพทย์
            </p>

            <div className="space-y-4">
              {mentalHealthSigns.map((sign, index) => (
                <div 
                  key={index} 
                  className={`p-5 rounded-2xl border-l-4 ${
                    sign.severity === 'mild' 
                      ? 'bg-green-50 border-green-400' 
                      : 'bg-warm-50 border-warm-400'
                  }`}
                >
                  <h3 className="font-bold text-gray-800 mb-1">{sign.title}</h3>
                  <p className="text-sm text-gray-600">{sign.desc}</p>
                </div>
              ))}
            </div>

            {/* Emergency Contact */}
            <div className="mt-8 p-6 bg-white rounded-2xl shadow-soft border border-red-100">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-2">หากต้องการความช่วยเหลือเร่งด่วน</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    หากมีความคิดทำร้ายตัวเองหรือลูก กรุณาติดต่อขอความช่วยเหลือทันที
                  </p>
                  <div className="space-y-1 text-sm">
                    <p><strong>สายด่วนสุขภาพจิต:</strong> 1323 (24 ชั่วโมง)</p>
                    <p><strong>ฉุกเฉิน:</strong> 1669</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Self-Care Activities */}
      <section className="py-16 bg-white">
        <div className="section-container">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-accent-100 flex items-center justify-center">
              <Heart className="w-6 h-6 text-accent-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">กิจกรรมผ่อนคลาย</h2>
          </div>

          <p className="text-gray-600 mb-6 max-w-2xl">
            แม้จะมีเวลาน้อย แต่ลองหาเวลาสักเล็กน้อยเพื่อทำสิ่งที่ทำให้คุณมีความสุข
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {selfCareActivities.map((activity, index) => (
              <div key={index} className="p-4 bg-gradient-to-br from-accent-50 to-warm-50 rounded-2xl text-center">
                <div className="text-3xl mb-2">{activity.icon}</div>
                <h3 className="font-medium text-gray-800 text-sm mb-1">{activity.title}</h3>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Support Network */}
      <section className="py-16 gradient-soft">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-16 h-16 rounded-2xl bg-primary-100 flex items-center justify-center mx-auto mb-6">
              <Users className="w-8 h-8 text-primary-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">คุณไม่ได้อยู่คนเดียว</h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              การเป็นแม่เป็นเรื่องที่ท้าทาย ไม่มีใครสมบูรณ์แบบ ขอให้รู้ว่าคุณทำได้ดีมากแล้ว
            </p>
            
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-5 bg-white rounded-2xl shadow-soft">
                <div className="text-2xl mb-2">👨‍👩‍👧</div>
                <h3 className="font-medium text-gray-800 mb-1">ครอบครัว</h3>
                <p className="text-xs text-gray-500">ขอความช่วยเหลือจากคนรอบข้าง</p>
              </div>
              <div className="p-5 bg-white rounded-2xl shadow-soft">
                <div className="text-2xl mb-2">👩‍⚕️</div>
                <h3 className="font-medium text-gray-800 mb-1">แพทย์และพยาบาล</h3>
                <p className="text-xs text-gray-500">ปรึกษาผู้เชี่ยวชาญเมื่อต้องการ</p>
              </div>
              <div className="p-5 bg-white rounded-2xl shadow-soft">
                <div className="text-2xl mb-2">👭</div>
                <h3 className="font-medium text-gray-800 mb-1">กลุ่มคุณแม่</h3>
                <p className="text-xs text-gray-500">แบ่งปันประสบการณ์กับคุณแม่คนอื่น</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Affirmation */}
      <section className="py-12 bg-gradient-to-r from-accent-400 to-warm-400">
        <div className="section-container text-center">
          <p className="text-2xl sm:text-3xl font-bold text-white mb-2">
            💜 คุณเป็นแม่ที่ดีพอแล้ว 💜
          </p>
          <p className="text-accent-100">
            ทุกความพยายามของคุณมีค่า ลูกน้อยรักคุณมากที่สุด
          </p>
        </div>
      </section>
    </div>
  );
}
