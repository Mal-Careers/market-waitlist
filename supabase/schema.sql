-- ==============================================================================
-- MAL CREDIT - WAITLIST DATABASE SCHEMA (SUPABASE / POSTGRESQL)
-- ==============================================================================

-- Create waitlist_entries table if it does not already exist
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

-- Comments for schema documentation
COMMENT ON TABLE public.waitlist_entries IS 'Captures early-access waitlist signups for Mal Credit lending expansion in the Philippines.';
COMMENT ON COLUMN public.waitlist_entries.full_name IS 'Customer full name';
COMMENT ON COLUMN public.waitlist_entries.contact IS 'Customer email address or formatted phone number';
COMMENT ON COLUMN public.waitlist_entries.contact_type IS 'Distinguishes contact mechanism: email vs phone';
COMMENT ON COLUMN public.waitlist_entries.referral_source IS 'How the user discovered Mal Credit (e.g. Social Media, Friend Referral, Search Engine)';
COMMENT ON COLUMN public.waitlist_entries.market IS 'Target market segment or geographical region (e.g. Metro Manila - SME, Cebu - Personal)';
COMMENT ON COLUMN public.waitlist_entries.created_at IS 'Registration timestamp (ISO 8601 / UTC)';

-- Indexes for performance and quick analytics
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_contact ON public.waitlist_entries (contact);
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_created_at ON public.waitlist_entries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_waitlist_entries_market ON public.waitlist_entries (market);

-- Enable Row Level Security (RLS)
ALTER TABLE public.waitlist_entries ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running migration
DROP POLICY IF EXISTS "Allow anonymous waitlist registration" ON public.waitlist_entries;
DROP POLICY IF EXISTS "Allow service role full access" ON public.waitlist_entries;

-- Policy 1: Allow public/anonymous visitors to insert into waitlist_entries
CREATE POLICY "Allow anonymous waitlist registration"
ON public.waitlist_entries
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Policy 2: Restrict SELECT/UPDATE/DELETE access to authenticated admin/service_role only
CREATE POLICY "Allow service role full access"
ON public.waitlist_entries
FOR ALL
TO service_role
USING (true)
WITH CHECK (true);
