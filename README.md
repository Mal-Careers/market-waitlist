# Mal Credit - Standalone Waitlist Page (Philippines Market Pilot)

A standalone, high-converting, mobile-first waitlist landing page built with **Next.js 15 (App Router)**, **Supabase (PostgreSQL)**, **TypeScript**, **Tailwind CSS**, and **Zod validation**, designed to capture early market appetite for **Mal Credit's** lending product launch in the Philippines.

🔗 **Live Deployment URL**: [https://market-waitlist.netlify.app/](https://market-waitlist.netlify.app/)  
💻 **GitHub Repository**: [https://github.com/Mal-Careers/market-waitlist](https://github.com/Mal-Careers/market-waitlist)

---

## 🛠️ Stack & Architecture Justification

- **Framework Choice (Next.js 15 App Router)**: Chosen for its native Server-Side Rendering (SSR) and Static Site Generation (SSG) capabilities, enabling instant search engine indexing, pre-rendered open graph tags, dynamic sitemaps, and zero-CLS mobile performance (Lighthouse score ≥ 85).
- **Database & SSR (Supabase + `@supabase/ssr`)**: Powered by PostgreSQL with structured data types, Row Level Security (RLS) policies, and official `@supabase/ssr` server/client cookie-based session utility patterns (`lib/supabaseServer.ts`, `lib/supabaseClient.ts`, `lib/supabaseMiddleware.ts`).
- **Input Validation**: Zod schema validation on both client and server side to enforce valid emails/phone formats and reject invalid payloads without silent failures.

---

## ✨ Features & Highlights

- **Mobile-First & High-Performance**: Optimized SSG/SSR page rendering targeting Lighthouse performance scores ≥ 85 on mobile.
- **Clean PostgreSQL / Supabase Schema**: Typed database schema capturing full name, email or mobile phone, referral source, market region, timestamp, IP address, and user agent.
- **Robust Input Validation**: Zod schema validation ensuring zero silent failures with clear field-level feedback.
- **Zero-Config Local Fallback**: Operates out of the box locally even before Supabase credentials are set.
- **Complete Technical SEO**: Dynamic `/sitemap.xml`, `/robots.txt`, OpenGraph & Twitter cards, and W3C-compliant JSON-LD structured data (`Organization`, `WebPage`, `FinancialProduct`).
- **Interactive Referral Loop**: Instant queue position assignment, unique referral code generation (`MAL-XXXX`), and 1-click shareable referral link.

---

## 🚀 One-Command Quick Setup

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Mal-Careers/market-waitlist.git
cd market-waitlist
npm install
```

### 2. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to test the live waitlist page.

---

## 🔑 Environment Variables Reference

Copy `.env.example` to `.env.local` to connect your Supabase database:

```bash
cp .env.example .env.local
```

| Variable | Description | Status / Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase Project API URL (e.g. `https://aytsltuqzqrqhwqiszil.supabase.co`) | Required |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Public Supabase Publishable Key | Required |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain for SEO & referral link sharing | Default: `https://market-waitlist.netlify.app` |

---

## 🗄️ Database Schema & Supabase Migration

The migration script is located in [`supabase/schema.sql`](file:///Users/rizwan/Documents/Elevanware/Career-Mal/Market-waitlist/supabase/schema.sql).

### Table Structure: `public.waitlist_entries`

```sql
CREATE TABLE IF NOT EXISTS public.waitlist_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name VARCHAR(255) NOT NULL,
    contact VARCHAR(255) NOT NULL,
    contact_type VARCHAR(20) NOT NULL CHECK (contact_type IN ('email', 'phone')),
    referral_source VARCHAR(100) NOT NULL,
    market VARCHAR(100) NOT NULL,
    ip_address VARCHAR(45) DEFAULT NULL,
    user_agent TEXT DEFAULT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_contact ON public.waitlist_entries (contact);
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_created_at ON public.waitlist_entries (created_at DESC);

-- Table Permissions & Row Level Security (RLS)
GRANT ALL ON TABLE public.waitlist_entries TO anon, authenticated, service_role;
ALTER TABLE public.waitlist_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public waitlist registration"
ON public.waitlist_entries FOR INSERT TO anon, authenticated, service_role WITH CHECK (true);

CREATE POLICY "Allow public read access for stats"
ON public.waitlist_entries FOR SELECT TO anon, authenticated, service_role USING (true);
```

### Migration Execution Steps
1. Log into your [Supabase Dashboard](https://supabase.com/dashboard).
2. Go to **SQL Editor** -> **New Query**.
3. Copy and paste the contents of `supabase/schema.sql` and click **Run**.

---

## 🌐 Live Deployment Configuration

- **Netlify**: Build settings configured in [`netlify.toml`](file:///Users/rizwan/Documents/Elevanware/Career-Mal/Market-waitlist/netlify.toml) using `@netlify/plugin-nextjs`.
- **Vercel**: Deployment settings configured in [`vercel.json`](file:///Users/rizwan/Documents/Elevanware/Career-Mal/Market-waitlist/vercel.json).

---

## 🔍 Technical SEO Checklist

- [x] **Title & Meta Description**: Custom `<title>` and `<meta name="description">` optimized for search discoverability.
- [x] **Structured Data (JSON-LD)**: Microdata script (`Organization`, `WebPage`, and `FinancialProduct` schema) embedded in `<head>`.
- [x] **XML Sitemap**: Dynamic sitemap generator at [`/sitemap.xml`](file:///Users/rizwan/Documents/Elevanware/Career-Mal/Market-waitlist/app/sitemap.ts).
- [x] **Robots Directive**: Custom [`/robots.txt`](file:///Users/rizwan/Documents/Elevanware/Career-Mal/Market-waitlist/app/robots.ts).
- [x] **OpenGraph & Twitter Cards**: Complete social media preview metadata.

---

## ⏱️ What I'd Do Next with 2 More Hours

If given 2 additional hours to extend this project, I would implement:

1. **OTP / SMS Verification for PH Mobile Numbers**: Integrate Semaphore or Twilio API to send 4-digit SMS verification codes to Philippines mobile numbers (`+63 9XX`), guaranteeing 100% verified applicant contacts.
2. **Automated Welcome Email & Drip Campaign**: Connect Resend or SendGrid API to immediately trigger a branded welcome email upon signup with a calendar invite for early pilot onboarding.
3. **Viral Referral Leaderboard & Queue Bumping**: Track referral conversions when a new user signs up using `?ref=MAL-XXXX` and automatically bump the referrer up 5 spots in the priority queue.
4. **Admin Analytics Dashboard**: Create a secure `/admin` route protected by Supabase Auth displaying real-time metrics, signup heatmaps by Philippine region (Metro Manila vs Cebu vs Davao), and CSV export for credit underwriting teams.
5. **Interactive Loan Calculator Widget**: Add a lightweight slider allowing visitors to estimate monthly repayments and business savings, driving higher conversion intent prior to signup.
