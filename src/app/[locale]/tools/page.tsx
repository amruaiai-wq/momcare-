'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { ChevronRight, Briefcase, Syringe, ClipboardCheck, Stethoscope, Check, Printer } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChecklistItem {
  id: string;
  title: string;
  notes?: string;
  isEssential: boolean;
}

export default function ToolsPage() {
  const t = useTranslations('tools');
  
  const [activeTab, setActiveTab] = useState('hospital-bag');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // Load checked items from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(`momcare_checklist_${activeTab}`);
    if (saved) {
      setCheckedItems(JSON.parse(saved));
    } else {
      setCheckedItems({});
    }
  }, [activeTab]);

  // Save checked items
  const toggleItem = (itemId: string) => {
    const newChecked = { ...checkedItems, [itemId]: !checkedItems[itemId] };
    setCheckedItems(newChecked);
    localStorage.setItem(`momcare_checklist_${activeTab}`, JSON.stringify(newChecked));
  };

  const tabs = [
    { id: 'hospital-bag', title: t('hospitalBag'), icon: Briefcase, color: 'accent' },
    { id: 'vaccination', title: t('vaccination'), icon: Syringe, color: 'sky' },
    { id: 'development', title: t('devChecklist'), icon: ClipboardCheck, color: 'primary' },
    { id: 'doctor-visit', title: t('doctorVisit'), icon: Stethoscope, color: 'warm' },
  ];

  // Hospital bag items
  const hospitalBagItems: ChecklistItem[] = [
    { id: 'hb-1', title: 'บัตรประชาชน / พาสปอร์ต', notes: 'สำหรับลงทะเบียน', isEssential: true },
    { id: 'hb-2', title: 'บัตรประกันสุขภาพ', notes: 'ประกันสังคมหรือประกันเอกชน', isEssential: true },
    { id: 'hb-3', title: 'สมุดฝากครรภ์', notes: 'บันทึกการตรวจครรภ์ทั้งหมด', isEssential: true },
    { id: 'hb-4', title: 'เสื้อผ้าคุณแม่ 2-3 ชุด', notes: 'เสื้อผ้าสบายๆ เสื้อให้นม', isEssential: true },
    { id: 'hb-5', title: 'ชุดกลับบ้าน', notes: 'เสื้อผ้าสบายๆ สำหรับวันกลับบ้าน', isEssential: false },
    { id: 'hb-6', title: 'ชุดเด็กแรกเกิด 2-3 ชุด', notes: 'เสื้อผ้าเด็ก หมวก ถุงมือถุงเท้า', isEssential: true },
    { id: 'hb-7', title: 'ผ้าห่มเด็ก', notes: 'ผ้าห่มนุ่มๆ สำหรับห่อตัว', isEssential: true },
    { id: 'hb-8', title: 'ผ้าอ้อมเด็ก', notes: 'ผ้าอ้อมสำเร็จรูปไซส์ NB', isEssential: true },
    { id: 'hb-9', title: 'ของใช้ส่วนตัว', notes: 'แปรงสีฟัน สบู่ แชมพู ผ้าเช็ดตัว', isEssential: true },
    { id: 'hb-10', title: 'ผ้าอนามัยหลังคลอด', notes: 'ผ้าอนามัยแบบกลางคืน', isEssential: true },
    { id: 'hb-11', title: 'เครื่องชาร์จโทรศัพท์', isEssential: false },
    { id: 'hb-12', title: 'หนังสือ / หูฟัง', notes: 'สำหรับผ่อนคลาย', isEssential: false },
    { id: 'hb-13', title: 'ขนมเบาๆ', notes: 'ขนมที่กินง่าย ให้พลังงาน', isEssential: false },
    { id: 'hb-14', title: 'หมอนให้นม', notes: 'ถ้ามี จะช่วยได้มาก', isEssential: false },
    { id: 'hb-15', title: 'Car Seat', notes: 'สำหรับพาลูกกลับบ้าน', isEssential: false },
  ];

  // Vaccination schedule
  const vaccinationItems: ChecklistItem[] = [
    { id: 'vac-1', title: 'แรกเกิด: BCG + ตับอักเสบบี เข็ม 1', notes: 'ฉีดที่โรงพยาบาล', isEssential: true },
    { id: 'vac-2', title: '1 เดือน: ตับอักเสบบี เข็ม 2', isEssential: true },
    { id: 'vac-3', title: '2 เดือน: DTP-HB-Hib + OPV + Rota', notes: 'วัคซีน 5 โรค + โปลิโอ + โรต้า', isEssential: true },
    { id: 'vac-4', title: '4 เดือน: DTP-HB-Hib + OPV + Rota (เข็ม 2)', isEssential: true },
    { id: 'vac-5', title: '6 เดือน: DTP-HB-Hib + OPV + Rota (เข็ม 3)', isEssential: true },
    { id: 'vac-6', title: '6 เดือน: ไข้หวัดใหญ่', notes: 'ฉีดทุกปี', isEssential: false },
    { id: 'vac-7', title: '9 เดือน: MMR (หัด หัดเยอรมัน คางทูม)', isEssential: true },
    { id: 'vac-8', title: '12 เดือน: ไข้สมองอักเสบ JE', isEssential: true },
    { id: 'vac-9', title: '18 เดือน: DTP-HB-Hib + OPV (กระตุ้น)', isEssential: true },
    { id: 'vac-10', title: '2.5 ปี: MMR + JE (กระตุ้น)', isEssential: true },
    { id: 'vac-11', title: '4 ปี: DTP + OPV (กระตุ้น)', isEssential: true },
  ];

  // Doctor visit checklist
  const doctorVisitItems: ChecklistItem[] = [
    { id: 'doc-1', title: 'สมุดบันทึกสุขภาพ/สมุดชมพู', isEssential: true },
    { id: 'doc-2', title: 'ประวัติการฉีดวัคซีน', isEssential: true },
    { id: 'doc-3', title: 'รายการยาที่กินอยู่ (ถ้ามี)', isEssential: false },
    { id: 'doc-4', title: 'จดคำถามที่อยากถามหมอ', notes: 'เตรียมไว้ล่วงหน้า', isEssential: false },
    { id: 'doc-5', title: 'จดอาการผิดปกติที่สังเกตเห็น', isEssential: false },
    { id: 'doc-6', title: 'ผ้าอ้อมสำรอง', isEssential: true },
    { id: 'doc-7', title: 'นมหรืออาหารสำหรับลูก', isEssential: true },
    { id: 'doc-8', title: 'ของเล่นเล็กๆ', notes: 'สำหรับรอคิว', isEssential: false },
    { id: 'doc-9', title: 'เสื้อผ้าสำรอง', isEssential: false },
  ];

  // Development checklist (6 months example)
  const developmentItems: ChecklistItem[] = [
    { id: 'dev-1', title: 'พลิกตัวได้ (คว่ำ → หงาย)', notes: '4-6 เดือน', isEssential: false },
    { id: 'dev-2', title: 'นั่งได้เมื่อมีคนพยุง', notes: '4-6 เดือน', isEssential: false },
    { id: 'dev-3', title: 'เอื้อมมือคว้าของ', notes: '4-6 เดือน', isEssential: false },
    { id: 'dev-4', title: 'ส่งเสียงอ้อแอ้ บา-บา มา-มา', notes: '4-6 เดือน', isEssential: false },
    { id: 'dev-5', title: 'หันมองเมื่อเรียกชื่อ', notes: '4-6 เดือน', isEssential: false },
    { id: 'dev-6', title: 'จำใบหน้าพ่อแม่ได้', notes: '4-6 เดือน', isEssential: false },
    { id: 'dev-7', title: 'ยิ้มตอบ แสดงความรักใคร่', notes: '4-6 เดือน', isEssential: false },
    { id: 'dev-8', title: 'สนใจกระจก', notes: '4-6 เดือน', isEssential: false },
  ];

  const getItems = (): ChecklistItem[] => {
    switch (activeTab) {
      case 'hospital-bag': return hospitalBagItems;
      case 'vaccination': return vaccinationItems;
      case 'development': return developmentItems;
      case 'doctor-visit': return doctorVisitItems;
      default: return [];
    }
  };

  const items = getItems();
  const completedCount = items.filter(item => checkedItems[item.id]).length;
  const progress = Math.round((completedCount / items.length) * 100);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-12 sm:py-16 gradient-soft">
        <div className="section-container">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-primary-600 transition-colors">หน้าแรก</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-700">{t('title')}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">{t('title')}</h1>
          <p className="text-gray-600">เช็กลิสต์พร้อมใช้สำหรับคุณแม่</p>
        </div>
      </section>

      {/* Tabs */}
      <section className="sticky top-16 sm:top-20 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="section-container">
          <div className="flex gap-1 overflow-x-auto py-3 -mx-4 px-4 sm:mx-0 sm:px-0">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                  activeTab === tab.id
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-gray-600 hover:bg-gray-100'
                )}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Checklist Content */}
      <section className="py-8 sm:py-12">
        <div className="section-container">
          <div className="max-w-2xl mx-auto">
            {/* Progress */}
            <div className="mb-6 p-4 bg-white rounded-2xl shadow-soft">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">ความคืบหน้า</span>
                <span className="text-sm text-primary-600 font-bold">{completedCount}/{items.length}</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-400 to-primary-500 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Print Button */}
            <div className="flex justify-end mb-4">
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors print:hidden"
              >
                <Printer className="w-4 h-4" />
                {t('print')}
              </button>
            </div>

            {/* Items */}
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={cn(
                    'flex items-start gap-4 p-4 bg-white rounded-xl border-2 cursor-pointer transition-all',
                    checkedItems[item.id]
                      ? 'border-primary-300 bg-primary-50'
                      : 'border-gray-100 hover:border-gray-200'
                  )}
                >
                  {/* Checkbox */}
                  <div className={cn(
                    'w-6 h-6 rounded-lg border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all',
                    checkedItems[item.id]
                      ? 'bg-primary-500 border-primary-500'
                      : 'border-gray-300'
                  )}>
                    {checkedItems[item.id] && <Check className="w-4 h-4 text-white" />}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        'font-medium transition-all',
                        checkedItems[item.id] ? 'text-gray-500 line-through' : 'text-gray-800'
                      )}>
                        {item.title}
                      </span>
                      {item.isEssential && (
                        <span className="px-2 py-0.5 bg-accent-100 text-accent-600 text-xs rounded-full">
                          จำเป็น
                        </span>
                      )}
                    </div>
                    {item.notes && (
                      <p className="text-sm text-gray-500 mt-1">{item.notes}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Reset Button */}
            <div className="mt-8 text-center print:hidden">
              <button
                onClick={() => {
                  setCheckedItems({});
                  localStorage.removeItem(`momcare_checklist_${activeTab}`);
                }}
                className="text-sm text-gray-500 hover:text-gray-700 underline"
              >
                รีเซ็ตเช็กลิสต์
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Print styles */}
      <style jsx global>{`
        @media print {
          header, footer, nav, .print\\:hidden {
            display: none !important;
          }
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
        }
      `}</style>
    </div>
  );
}
