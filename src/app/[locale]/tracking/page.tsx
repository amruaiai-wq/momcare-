'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { 
  Plus, Baby, ChevronRight, Calendar, 
  CheckCircle2, Circle, AlertCircle, Edit2, Trash2 
} from 'lucide-react';
import { cn, formatAge, calculateAge, getAgeGroupKey } from '@/lib/utils';

// Types
interface Child {
  id: string;
  name: string;
  date_of_birth: string;
  gender: 'male' | 'female' | 'other' | null;
  avatar_url: string | null;
  is_pregnancy: boolean;
  expected_due_date: string | null;
}

interface MilestoneProgress {
  milestone_id: string;
  status: 'achieved' | 'not_yet' | 'concerned';
}

export default function TrackingPage() {
  const t = useTranslations('tracking');
  const locale = 'th'; // Get from useLocale() in production

  // State
  const [children, setChildren] = useState<Child[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingChild, setEditingChild] = useState<Child | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    date_of_birth: '',
    gender: '' as 'male' | 'female' | 'other' | '',
    is_pregnancy: false,
    expected_due_date: '',
  });

  // Load children from localStorage (replace with Supabase in production)
  useEffect(() => {
    const saved = localStorage.getItem('momcare_children');
    if (saved) {
      setChildren(JSON.parse(saved));
    }
    setIsLoading(false);
  }, []);

  // Save children to localStorage
  const saveChildren = (newChildren: Child[]) => {
    localStorage.setItem('momcare_children', JSON.stringify(newChildren));
    setChildren(newChildren);
  };

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newChild: Child = {
      id: editingChild?.id || crypto.randomUUID(),
      name: formData.name,
      date_of_birth: formData.date_of_birth,
      gender: formData.gender || null,
      avatar_url: null,
      is_pregnancy: formData.is_pregnancy,
      expected_due_date: formData.expected_due_date || null,
    };

    if (editingChild) {
      // Update existing
      saveChildren(children.map(c => c.id === editingChild.id ? newChild : c));
    } else {
      // Add new
      saveChildren([...children, newChild]);
    }

    resetForm();
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: '',
      date_of_birth: '',
      gender: '',
      is_pregnancy: false,
      expected_due_date: '',
    });
    setShowAddForm(false);
    setEditingChild(null);
  };

  // Delete child
  const handleDelete = (id: string) => {
    if (confirm('คุณต้องการลบข้อมูลนี้หรือไม่?')) {
      saveChildren(children.filter(c => c.id !== id));
    }
  };

  // Edit child
  const handleEdit = (child: Child) => {
    setEditingChild(child);
    setFormData({
      name: child.name,
      date_of_birth: child.date_of_birth,
      gender: child.gender || '',
      is_pregnancy: child.is_pregnancy,
      expected_due_date: child.expected_due_date || '',
    });
    setShowAddForm(true);
  };

  // Calculate progress (mock data - replace with actual DB query)
  const getProgress = (childId: string): number => {
    // Mock: random progress for demo
    return Math.floor(Math.random() * 100);
  };

  return (
    <div className="min-h-screen gradient-soft">
      {/* Header */}
      <section className="py-12 sm:py-16">
        <div className="section-container">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-primary-600 transition-colors">
              หน้าแรก
            </Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-700">{t('title')}</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">
                {t('title')}
              </h1>
              <p className="text-gray-600 mt-2">
                บันทึกและติดตามพัฒนาการลูกน้อยของคุณ
              </p>
            </div>
            
            <button
              onClick={() => setShowAddForm(true)}
              className="btn-primary"
            >
              <Plus className="w-5 h-5 mr-2" />
              {t('addChild')}
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="pb-16">
        <div className="section-container">
          {/* Add/Edit Form Modal */}
          {showAddForm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl shadow-soft-lg max-w-md w-full p-6 sm:p-8 animate-slide-up">
                <h2 className="text-xl font-bold text-gray-800 mb-6">
                  {editingChild ? 'แก้ไขข้อมูลลูก' : t('addChild')}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t('form.name')} *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      placeholder="ชื่อลูก"
                    />
                  </div>

                  {/* Pregnancy toggle */}
                  <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl">
                    <input
                      type="checkbox"
                      id="is_pregnancy"
                      checked={formData.is_pregnancy}
                      onChange={(e) => setFormData({ ...formData, is_pregnancy: e.target.checked })}
                      className="w-5 h-5 rounded text-primary-500 focus:ring-primary-500"
                    />
                    <label htmlFor="is_pregnancy" className="text-sm text-gray-700">
                      กำลังตั้งครรภ์ (Pregnancy Tracking)
                    </label>
                  </div>

                  {/* Date fields based on pregnancy status */}
                  {formData.is_pregnancy ? (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        วันกำหนดคลอด *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.expected_due_date}
                        onChange={(e) => setFormData({ ...formData, expected_due_date: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {t('form.dob')} *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date_of_birth}
                        onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      />
                    </div>
                  )}

                  {/* Gender */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {t('form.gender')}
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, gender: 'male' })}
                        className={cn(
                          'flex-1 py-3 rounded-xl border-2 font-medium transition-all',
                          formData.gender === 'male'
                            ? 'border-sky-400 bg-sky-50 text-sky-700'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        )}
                      >
                        👦 {t('form.male')}
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, gender: 'female' })}
                        className={cn(
                          'flex-1 py-3 rounded-xl border-2 font-medium transition-all',
                          formData.gender === 'female'
                            ? 'border-accent-400 bg-accent-50 text-accent-700'
                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                        )}
                      >
                        👧 {t('form.female')}
                      </button>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={resetForm}
                      className="flex-1 btn-soft"
                    >
                      {t('form.cancel')}
                    </button>
                    <button
                      type="submit"
                      className="flex-1 btn-primary"
                    >
                      {t('form.save')}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Children Grid */}
          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin mx-auto"></div>
              <p className="mt-4 text-gray-500">กำลังโหลด...</p>
            </div>
          ) : children.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Baby className="w-12 h-12 text-primary-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                ยังไม่มีข้อมูลลูก
              </h3>
              <p className="text-gray-500 mb-6">
                {t('empty')}
              </p>
              <button
                onClick={() => setShowAddForm(true)}
                className="btn-primary"
              >
                <Plus className="w-5 h-5 mr-2" />
                {t('addChild')}
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {children.map((child) => {
                const age = child.is_pregnancy 
                  ? null 
                  : calculateAge(child.date_of_birth);
                const ageText = child.is_pregnancy
                  ? `กำหนดคลอด: ${new Date(child.expected_due_date!).toLocaleDateString('th-TH')}`
                  : formatAge(child.date_of_birth, locale as 'th' | 'en');
                const progress = getProgress(child.id);
                const ageGroup = age ? getAgeGroupKey(age.totalMonths) : null;

                return (
                  <div
                    key={child.id}
                    className="card-soft group relative"
                  >
                    {/* Edit/Delete buttons */}
                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleEdit(child)}
                        className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button
                        onClick={() => handleDelete(child.id)}
                        className="p-2 rounded-lg bg-red-50 hover:bg-red-100 transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>

                    {/* Avatar */}
                    <div className={cn(
                      'w-16 h-16 rounded-2xl flex items-center justify-center mb-4 text-3xl',
                      child.is_pregnancy 
                        ? 'bg-accent-100' 
                        : child.gender === 'female' 
                          ? 'bg-accent-100' 
                          : 'bg-sky-100'
                    )}>
                      {child.is_pregnancy ? '🤰' : child.gender === 'female' ? '👧' : '👦'}
                    </div>

                    {/* Name */}
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      {child.name}
                    </h3>

                    {/* Age */}
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span>{ageText}</span>
                    </div>

                    {/* Progress (for non-pregnancy) */}
                    {!child.is_pregnancy && (
                      <div className="mb-4">
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-gray-600">พัฒนาการที่บันทึกแล้ว</span>
                          <span className="font-medium text-primary-600">{progress}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-primary-400 to-primary-500 rounded-full transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>
                    )}

                    {/* Action */}
                    <Link
                      href={child.is_pregnancy 
                        ? `/pregnancy` 
                        : `/tracking/${child.id}`
                      }
                      className="flex items-center justify-center gap-2 w-full py-2.5 bg-primary-50 text-primary-600 rounded-xl font-medium hover:bg-primary-100 transition-colors"
                    >
                      <span>{child.is_pregnancy ? 'ดูข้อมูลการตั้งครรภ์' : 'ดูพัฒนาการ'}</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                );
              })}

              {/* Add new card */}
              <button
                onClick={() => setShowAddForm(true)}
                className="min-h-[200px] border-2 border-dashed border-gray-300 rounded-3xl flex flex-col items-center justify-center gap-3 text-gray-500 hover:border-primary-400 hover:text-primary-600 hover:bg-primary-50 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                  <Plus className="w-6 h-6" />
                </div>
                <span className="font-medium">{t('addChild')}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Milestone Status Legend */}
      <section className="py-8 bg-white border-t border-gray-100">
        <div className="section-container">
          <h3 className="text-sm font-medium text-gray-700 mb-3">สถานะพัฒนาการ:</h3>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary-500" />
              <span className="text-sm text-gray-600">{t('status.achieved')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Circle className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600">{t('status.notYet')}</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-warm-500" />
              <span className="text-sm text-gray-600">{t('status.concerned')}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
