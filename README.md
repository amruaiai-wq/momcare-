# MomCare+ 🤱

**คู่หูดูแลแม่และลูก | Your Trusted Parenting Companion**

แอปพลิเคชันดูแลสุขภาพแม่และเด็กตั้งแต่ตั้งครรภ์จนถึง 6 ขวบ  
A bilingual (Thai/English) maternal and child care web application.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)
![Supabase](https://img.shields.io/badge/Supabase-Database-green)

---

## ✨ Features | ฟีเจอร์หลัก

- 🌐 **Bilingual Support** - Full Thai and English support with seamless language switching
- 🤰 **Pregnancy Journey** - Trimester-by-trimester guidance with weekly baby development
- 👶 **Child Development** - Age-appropriate milestones from 0-6 years
- 📊 **Development Tracking** - Record and track your child's milestones
- 🥗 **Nutrition Guide** - Age-appropriate nutrition and supplement information
- 💝 **Mom's Self-Care** - Postpartum recovery and mental health support
- ✅ **Interactive Checklists** - Hospital bag, vaccination schedule, and more
- 📱 **Mobile-First Design** - Responsive and accessible on all devices

---

## 🚀 Quick Start | เริ่มต้นใช้งาน

### Prerequisites | สิ่งที่ต้องมี

- Node.js 18.17 or later
- npm or yarn
- Supabase account (free tier works)

### Installation | การติดตั้ง

```bash
# Clone the repository
git clone https://github.com/your-username/momcare-plus.git
cd momcare-plus

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Add your Supabase credentials to .env.local

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

---

## 🗄️ Database Setup | ตั้งค่าฐานข้อมูล

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Copy your project URL and anon key to `.env.local`

### 2. Run Schema Migration

```bash
# Using Supabase CLI
supabase db push

# Or manually run the SQL in supabase/schema.sql
```

### 3. Seed Sample Data (Optional)

```bash
npm run db:seed
```

---

## 📁 Project Structure | โครงสร้างโปรเจค

```
momcare-plus/
├── src/
│   ├── app/
│   │   └── [locale]/          # i18n routing
│   │       ├── page.tsx       # Home page
│   │       ├── pregnancy/     # Pregnancy content
│   │       ├── development/   # Child development
│   │       ├── nutrition/     # Nutrition guide
│   │       ├── self-care/     # Mom's self-care
│   │       ├── tools/         # Checklists & tools
│   │       └── tracking/      # Development tracking
│   ├── components/
│   │   ├── ui/               # Reusable UI components
│   │   ├── layout/           # Header, Footer, etc.
│   │   └── features/         # Feature-specific components
│   ├── lib/
│   │   ├── supabase/         # Supabase client utilities
│   │   └── utils.ts          # Helper functions
│   ├── hooks/                # Custom React hooks
│   ├── types/                # TypeScript definitions
│   └── styles/               # Global styles
├── messages/
│   ├── th.json              # Thai translations
│   └── en.json              # English translations
├── supabase/
│   └── schema.sql           # Database schema
└── public/                   # Static assets
```

---

## 🌍 Internationalization | ระบบหลายภาษา

This app uses `next-intl` for i18n. Translations are stored in `/messages/`.

### Adding New Translations

1. Add keys to both `th.json` and `en.json`
2. Use in components:

```tsx
import { useTranslations } from 'next-intl';

function MyComponent() {
  const t = useTranslations('namespace');
  return <p>{t('key')}</p>;
}
```

### Switching Languages

The language switcher is in the header. URLs are structured as:
- Thai (default): `/`, `/pregnancy`, `/development`
- English: `/en`, `/en/pregnancy`, `/en/development`

---

## 🎨 Design System | ระบบดีไซน์

### Colors

| Name | Hex | Usage |
|------|-----|-------|
| Primary Green | `#22c55e` | Primary actions, health themes |
| Accent Pink | `#f472b6` | Warmth, care, pregnancy |
| Warm Peach | `#fb923c` | Comfort, notifications |
| Sky Blue | `#38bdf8` | Trust, information |
| Cream | `#fefdfb` | Backgrounds |

### Typography

- **Thai**: Sarabun (Google Fonts)
- **English**: Nunito (Google Fonts)

### Components

Pre-built utility classes:
- `.card-soft` - Soft shadow card
- `.btn-primary` - Primary button
- `.btn-secondary` - Secondary button
- `.badge-achieved` / `.badge-notyet` / `.badge-concerned` - Status badges

---

## 📝 Content Management | การจัดการเนื้อหา

Content is stored in Supabase with i18n support:

- **Articles** - Main content with markdown support
- **Milestones** - Development milestones with age ranges
- **Checklists** - Interactive checklist items

Each content table has a corresponding `_translations` table for Thai/English content.

---

## 🔒 Authentication | ระบบยืนยันตัวตน

Uses Supabase Auth with:
- Email/Password
- Magic Link (optional)
- Social Login (Google, Facebook - configure in Supabase)

Row Level Security (RLS) ensures users can only access their own data.

---

## 📱 Progressive Web App

To enable PWA features, add:

```bash
npm install next-pwa
```

Then configure in `next.config.mjs`.

---

## 🧪 Testing

```bash
# Run linting
npm run lint

# Type checking
npx tsc --noEmit
```

---

## 🚢 Deployment | การ Deploy

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Connect your GitHub repository
2. Add environment variables
3. Deploy!

### Other Platforms

Works with any Node.js hosting:
- Railway
- Render
- DigitalOcean App Platform
- Self-hosted (Docker)

---

## 🤝 Contributing | การมีส่วนร่วม

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments | ขอบคุณ

- Content based on WHO child development guidelines
- Thai Ministry of Public Health recommendations
- Illustrations by [Add your source]

---

## 📞 Contact | ติดต่อ

- Email: hello@momcare.plus
- Website: [momcare.plus](https://momcare.plus)

---

Made with ❤️ for all moms and babies
