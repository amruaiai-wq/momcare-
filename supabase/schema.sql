-- =====================================================
-- MomCare+ Database Schema
-- Supabase / PostgreSQL
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- USERS & PROFILES
-- =====================================================

-- Profiles table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  display_name VARCHAR(100),
  avatar_url TEXT,
  preferred_language VARCHAR(2) DEFAULT 'th' CHECK (preferred_language IN ('th', 'en')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- =====================================================
-- CHILDREN
-- =====================================================

CREATE TABLE public.children (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(100) NOT NULL,
  date_of_birth DATE NOT NULL,
  gender VARCHAR(10) CHECK (gender IN ('male', 'female', 'other')),
  expected_due_date DATE, -- For pregnancy tracking
  is_pregnancy BOOLEAN DEFAULT FALSE,
  avatar_url TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.children ENABLE ROW LEVEL SECURITY;

-- Children policies
CREATE POLICY "Users can CRUD own children" ON public.children
  FOR ALL USING (auth.uid() = user_id);

-- Index for faster queries
CREATE INDEX idx_children_user_id ON public.children(user_id);

-- =====================================================
-- MILESTONES (Master Data)
-- =====================================================

CREATE TABLE public.milestones (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  category VARCHAR(50) NOT NULL CHECK (category IN ('physical', 'cognitive', 'speech', 'motor', 'sleep', 'social')),
  age_range_start_months INTEGER NOT NULL, -- Start of applicable age in months
  age_range_end_months INTEGER NOT NULL,   -- End of applicable age in months
  is_pregnancy BOOLEAN DEFAULT FALSE,
  week_of_pregnancy INTEGER CHECK (week_of_pregnancy >= 1 AND week_of_pregnancy <= 42),
  is_red_flag BOOLEAN DEFAULT FALSE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS (read-only for authenticated users)
ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read milestones" ON public.milestones
  FOR SELECT TO authenticated USING (true);

-- =====================================================
-- MILESTONE TRANSLATIONS (i18n)
-- =====================================================

CREATE TABLE public.milestone_translations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  milestone_id UUID REFERENCES public.milestones(id) ON DELETE CASCADE NOT NULL,
  language_code VARCHAR(2) NOT NULL CHECK (language_code IN ('th', 'en')),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  tips TEXT,
  UNIQUE (milestone_id, language_code)
);

-- Enable RLS
ALTER TABLE public.milestone_translations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Authenticated users can read translations" ON public.milestone_translations
  FOR SELECT TO authenticated USING (true);

-- Index for faster queries
CREATE INDEX idx_milestone_trans_milestone ON public.milestone_translations(milestone_id);
CREATE INDEX idx_milestone_trans_lang ON public.milestone_translations(language_code);

-- =====================================================
-- CHILD MILESTONE PROGRESS
-- =====================================================

CREATE TABLE public.child_milestone_progress (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  child_id UUID REFERENCES public.children(id) ON DELETE CASCADE NOT NULL,
  milestone_id UUID REFERENCES public.milestones(id) ON DELETE CASCADE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'not_yet' CHECK (status IN ('achieved', 'not_yet', 'concerned')),
  achieved_at DATE,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE (child_id, milestone_id)
);

-- Enable RLS
ALTER TABLE public.child_milestone_progress ENABLE ROW LEVEL SECURITY;

-- Progress policies (check child ownership)
CREATE POLICY "Users can CRUD own children progress" ON public.child_milestone_progress
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.children 
      WHERE children.id = child_milestone_progress.child_id 
      AND children.user_id = auth.uid()
    )
  );

-- Indexes
CREATE INDEX idx_progress_child ON public.child_milestone_progress(child_id);
CREATE INDEX idx_progress_milestone ON public.child_milestone_progress(milestone_id);

-- =====================================================
-- ARTICLES (CMS Content)
-- =====================================================

CREATE TABLE public.articles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug VARCHAR(255) UNIQUE NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('pregnancy', 'development', 'nutrition', 'self-care', 'tools')),
  stage VARCHAR(50), -- e.g., 'trimester-1', '4-6-months'
  featured_image_url TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published articles" ON public.articles
  FOR SELECT USING (is_published = true);

-- =====================================================
-- ARTICLE TRANSLATIONS (i18n)
-- =====================================================

CREATE TABLE public.article_translations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  article_id UUID REFERENCES public.articles(id) ON DELETE CASCADE NOT NULL,
  language_code VARCHAR(2) NOT NULL CHECK (language_code IN ('th', 'en')),
  title VARCHAR(255) NOT NULL,
  excerpt TEXT,
  content TEXT NOT NULL, -- Markdown content
  meta_description VARCHAR(160),
  UNIQUE (article_id, language_code)
);

-- Enable RLS
ALTER TABLE public.article_translations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read article translations" ON public.article_translations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.articles 
      WHERE articles.id = article_translations.article_id 
      AND articles.is_published = true
    )
  );

-- Indexes
CREATE INDEX idx_article_trans_article ON public.article_translations(article_id);
CREATE INDEX idx_article_trans_lang ON public.article_translations(language_code);

-- =====================================================
-- CHECKLISTS (Master Data)
-- =====================================================

CREATE TABLE public.checklists (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  type VARCHAR(50) NOT NULL CHECK (type IN ('hospital_bag', 'vaccination', 'development', 'doctor_visit')),
  stage VARCHAR(50), -- Applicable stage
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.checklists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read checklists" ON public.checklists
  FOR SELECT USING (true);

-- =====================================================
-- CHECKLIST TRANSLATIONS (i18n)
-- =====================================================

CREATE TABLE public.checklist_translations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  checklist_id UUID REFERENCES public.checklists(id) ON DELETE CASCADE NOT NULL,
  language_code VARCHAR(2) NOT NULL CHECK (language_code IN ('th', 'en')),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  UNIQUE (checklist_id, language_code)
);

-- Enable RLS
ALTER TABLE public.checklist_translations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read checklist translations" ON public.checklist_translations
  FOR SELECT USING (true);

-- =====================================================
-- CHECKLIST ITEMS
-- =====================================================

CREATE TABLE public.checklist_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  checklist_id UUID REFERENCES public.checklists(id) ON DELETE CASCADE NOT NULL,
  sort_order INTEGER DEFAULT 0,
  is_essential BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.checklist_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read checklist items" ON public.checklist_items
  FOR SELECT USING (true);

-- =====================================================
-- CHECKLIST ITEM TRANSLATIONS (i18n)
-- =====================================================

CREATE TABLE public.checklist_item_translations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  item_id UUID REFERENCES public.checklist_items(id) ON DELETE CASCADE NOT NULL,
  language_code VARCHAR(2) NOT NULL CHECK (language_code IN ('th', 'en')),
  title VARCHAR(255) NOT NULL,
  notes TEXT,
  UNIQUE (item_id, language_code)
);

-- Enable RLS
ALTER TABLE public.checklist_item_translations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read item translations" ON public.checklist_item_translations
  FOR SELECT USING (true);

-- =====================================================
-- USER CHECKLIST PROGRESS
-- =====================================================

CREATE TABLE public.user_checklist_progress (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  item_id UUID REFERENCES public.checklist_items(id) ON DELETE CASCADE NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMPTZ,
  UNIQUE (user_id, item_id)
);

-- Enable RLS
ALTER TABLE public.user_checklist_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can CRUD own progress" ON public.user_checklist_progress
  FOR ALL USING (auth.uid() = user_id);

-- =====================================================
-- VACCINATION SCHEDULE
-- =====================================================

CREATE TABLE public.vaccinations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  age_months INTEGER NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.vaccinations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read vaccinations" ON public.vaccinations
  FOR SELECT USING (true);

-- =====================================================
-- VACCINATION TRANSLATIONS
-- =====================================================

CREATE TABLE public.vaccination_translations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  vaccination_id UUID REFERENCES public.vaccinations(id) ON DELETE CASCADE NOT NULL,
  language_code VARCHAR(2) NOT NULL CHECK (language_code IN ('th', 'en')),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  UNIQUE (vaccination_id, language_code)
);

-- Enable RLS
ALTER TABLE public.vaccination_translations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read vaccination translations" ON public.vaccination_translations
  FOR SELECT USING (true);

-- =====================================================
-- CHILD VACCINATION PROGRESS
-- =====================================================

CREATE TABLE public.child_vaccination_progress (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  child_id UUID REFERENCES public.children(id) ON DELETE CASCADE NOT NULL,
  vaccination_id UUID REFERENCES public.vaccinations(id) ON DELETE CASCADE NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at DATE,
  notes TEXT,
  UNIQUE (child_id, vaccination_id)
);

-- Enable RLS
ALTER TABLE public.child_vaccination_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can CRUD own children vaccinations" ON public.child_vaccination_progress
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.children 
      WHERE children.id = child_vaccination_progress.child_id 
      AND children.user_id = auth.uid()
    )
  );

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Function to automatically update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply triggers
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_children_updated_at BEFORE UPDATE ON public.children
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_progress_updated_at BEFORE UPDATE ON public.child_milestone_progress
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER update_articles_updated_at BEFORE UPDATE ON public.articles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =====================================================
-- HELPER VIEWS
-- =====================================================

-- View: Milestones with translations
CREATE OR REPLACE VIEW public.v_milestones AS
SELECT 
  m.id,
  m.category,
  m.age_range_start_months,
  m.age_range_end_months,
  m.is_pregnancy,
  m.week_of_pregnancy,
  m.is_red_flag,
  m.sort_order,
  mt.language_code,
  mt.title,
  mt.description,
  mt.tips
FROM public.milestones m
JOIN public.milestone_translations mt ON m.id = mt.milestone_id;

-- View: Articles with translations
CREATE OR REPLACE VIEW public.v_articles AS
SELECT 
  a.id,
  a.slug,
  a.category,
  a.stage,
  a.featured_image_url,
  a.is_published,
  a.published_at,
  at.language_code,
  at.title,
  at.excerpt,
  at.content,
  at.meta_description
FROM public.articles a
JOIN public.article_translations at ON a.id = at.article_id
WHERE a.is_published = true;

-- =====================================================
-- END OF SCHEMA
-- =====================================================
