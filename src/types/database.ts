// Database types for MomCare+
// Auto-generate with: npx supabase gen types typescript --local > src/types/database.ts

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Language = 'th' | 'en'
export type Gender = 'male' | 'female' | 'other'
export type MilestoneCategory = 'physical' | 'cognitive' | 'speech' | 'motor' | 'sleep' | 'social'
export type MilestoneStatus = 'achieved' | 'not_yet' | 'concerned'
export type ArticleCategory = 'pregnancy' | 'development' | 'nutrition' | 'self-care' | 'tools'
export type ChecklistType = 'hospital_bag' | 'vaccination' | 'development' | 'doctor_visit'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          display_name: string | null
          avatar_url: string | null
          preferred_language: Language
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          display_name?: string | null
          avatar_url?: string | null
          preferred_language?: Language
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          display_name?: string | null
          avatar_url?: string | null
          preferred_language?: Language
          updated_at?: string
        }
      }
      children: {
        Row: {
          id: string
          user_id: string
          name: string
          date_of_birth: string
          gender: Gender | null
          expected_due_date: string | null
          is_pregnancy: boolean
          avatar_url: string | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          date_of_birth: string
          gender?: Gender | null
          expected_due_date?: string | null
          is_pregnancy?: boolean
          avatar_url?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          name?: string
          date_of_birth?: string
          gender?: Gender | null
          expected_due_date?: string | null
          is_pregnancy?: boolean
          avatar_url?: string | null
          notes?: string | null
          updated_at?: string
        }
      }
      milestones: {
        Row: {
          id: string
          category: MilestoneCategory
          age_range_start_months: number
          age_range_end_months: number
          is_pregnancy: boolean
          week_of_pregnancy: number | null
          is_red_flag: boolean
          sort_order: number
          created_at: string
        }
        Insert: {
          id?: string
          category: MilestoneCategory
          age_range_start_months: number
          age_range_end_months: number
          is_pregnancy?: boolean
          week_of_pregnancy?: number | null
          is_red_flag?: boolean
          sort_order?: number
          created_at?: string
        }
        Update: {
          category?: MilestoneCategory
          age_range_start_months?: number
          age_range_end_months?: number
          is_pregnancy?: boolean
          week_of_pregnancy?: number | null
          is_red_flag?: boolean
          sort_order?: number
        }
      }
      milestone_translations: {
        Row: {
          id: string
          milestone_id: string
          language_code: Language
          title: string
          description: string | null
          tips: string | null
        }
        Insert: {
          id?: string
          milestone_id: string
          language_code: Language
          title: string
          description?: string | null
          tips?: string | null
        }
        Update: {
          milestone_id?: string
          language_code?: Language
          title?: string
          description?: string | null
          tips?: string | null
        }
      }
      child_milestone_progress: {
        Row: {
          id: string
          child_id: string
          milestone_id: string
          status: MilestoneStatus
          achieved_at: string | null
          notes: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          child_id: string
          milestone_id: string
          status?: MilestoneStatus
          achieved_at?: string | null
          notes?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          status?: MilestoneStatus
          achieved_at?: string | null
          notes?: string | null
          updated_at?: string
        }
      }
      articles: {
        Row: {
          id: string
          slug: string
          category: ArticleCategory
          stage: string | null
          featured_image_url: string | null
          is_published: boolean
          published_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          slug: string
          category: ArticleCategory
          stage?: string | null
          featured_image_url?: string | null
          is_published?: boolean
          published_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          slug?: string
          category?: ArticleCategory
          stage?: string | null
          featured_image_url?: string | null
          is_published?: boolean
          published_at?: string | null
          updated_at?: string
        }
      }
      article_translations: {
        Row: {
          id: string
          article_id: string
          language_code: Language
          title: string
          excerpt: string | null
          content: string
          meta_description: string | null
        }
        Insert: {
          id?: string
          article_id: string
          language_code: Language
          title: string
          excerpt?: string | null
          content: string
          meta_description?: string | null
        }
        Update: {
          article_id?: string
          language_code?: Language
          title?: string
          excerpt?: string | null
          content?: string
          meta_description?: string | null
        }
      }
    }
  }
}

// Convenience types
export type Profile = Database['public']['Tables']['profiles']['Row']
export type Child = Database['public']['Tables']['children']['Row']
export type Milestone = Database['public']['Tables']['milestones']['Row']
export type MilestoneTranslation = Database['public']['Tables']['milestone_translations']['Row']
export type MilestoneProgress = Database['public']['Tables']['child_milestone_progress']['Row']
export type Article = Database['public']['Tables']['articles']['Row']
export type ArticleTranslation = Database['public']['Tables']['article_translations']['Row']

// Joined types
export interface MilestoneWithTranslation extends Milestone {
  translations: MilestoneTranslation[]
}

export interface ArticleWithTranslation extends Article {
  translations: ArticleTranslation[]
}

export interface ChildWithProgress extends Child {
  progress: MilestoneProgress[]
}
