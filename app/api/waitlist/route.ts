import { NextRequest, NextResponse } from 'next/server';
import { waitlistSchema, getContactType } from '@/lib/validations';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import { insertFallbackRecord, getFallbackWaitlistStats } from '@/lib/db-fallback';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request input against Zod schema
    const validationResult = waitlistSchema.safeParse(body);
    if (!validationResult.success) {
      const fieldErrors: Record<string, string> = {};
      validationResult.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0].toString()] = err.message;
        }
      });

      return NextResponse.json(
        {
          success: false,
          error: 'Validation failed',
          details: fieldErrors,
        },
        { status: 400 }
      );
    }

    const { fullName, contact, market, referralSource } = validationResult.data;
    const contactType = getContactType(contact);

    // Extract headers for IP and User-Agent
    const ipAddress =
      request.headers.get('x-forwarded-for')?.split(',')[0] ||
      request.headers.get('x-real-ip') ||
      '127.0.0.1';
    const userAgent = request.headers.get('user-agent') || 'Unknown';

    // ------------------------------------------------------------------------
    // Case 1: Supabase Database Available
    // ------------------------------------------------------------------------
    if (isSupabaseConfigured && supabase) {
      // 1. Check for existing registration with same contact
      const { data: existingEntry, error: checkError } = await supabase
        .from('waitlist_entries')
        .select('id, created_at')
        .eq('contact', contact)
        .maybeSingle();

      if (checkError) {
        console.error('Supabase lookup error:', checkError);
      }

      if (existingEntry) {
        // Calculate position based on creation date
        const { count: earlierCount } = await supabase
          .from('waitlist_entries')
          .select('id', { count: 'exact', head: true })
          .lte('created_at', existingEntry.created_at);

        const { count: totalCount } = await supabase
          .from('waitlist_entries')
          .select('id', { count: 'exact', head: true });

        const position = (earlierCount || 1);

        return NextResponse.json({
          success: true,
          alreadyRegistered: true,
          message: 'You are already registered on the Mal Credit waitlist!',
          data: {
            id: existingEntry.id,
            fullName,
            contact,
            position,
            totalCount: totalCount || position,
            referralCode: `MAL-${String(position).padStart(4, '0')}`,
            mode: 'supabase'
          }
        });
      }

      // 2. Insert new record
      const { data: inserted, error: insertError } = await supabase
        .from('waitlist_entries')
        .insert([
          {
            full_name: fullName,
            contact,
            contact_type: contactType,
            market,
            referral_source: referralSource,
            ip_address: ipAddress,
            user_agent: userAgent
          }
        ])
        .select('id, created_at')
        .single();

      if (insertError) {
        console.error('Supabase insert error:', insertError);
        return NextResponse.json(
          {
            success: false,
            error: 'Failed to record waitlist entry in database. ' + insertError.message
          },
          { status: 500 }
        );
      }

      // 3. Count total entries for queue position
      const { count: totalCount } = await supabase
        .from('waitlist_entries')
        .select('id', { count: 'exact', head: true });

      const position = totalCount || 1;

      return NextResponse.json({
        success: true,
        alreadyRegistered: false,
        message: 'Successfully registered for Mal Credit early access!',
        data: {
          id: inserted.id,
          fullName,
          contact,
          position,
          totalCount: position,
          referralCode: `MAL-${String(position).padStart(4, '0')}`,
          mode: 'supabase'
        }
      });
    }

    // ------------------------------------------------------------------------
    // Case 2: Zero-Config Local Fallback Mode
    // ------------------------------------------------------------------------
    const result = await insertFallbackRecord({
      full_name: fullName,
      contact,
      contact_type: contactType,
      market,
      referral_source: referralSource,
      ip_address: ipAddress,
      user_agent: userAgent
    });

    return NextResponse.json({
      success: true,
      alreadyRegistered: false,
      message: 'Successfully registered for Mal Credit early access! (Local Preview Mode)',
      data: {
        id: result.record.id,
        fullName: result.record.full_name,
        contact: result.record.contact,
        position: result.position + 140, // Base offset for realistic demo stats
        totalCount: result.totalCount + 140,
        referralCode: `MAL-${String(result.position + 140).padStart(4, '0')}`,
        mode: 'fallback'
      }
    });

  } catch (error: unknown) {
    console.error('Waitlist API Exception:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
    return NextResponse.json(
      {
        success: false,
        error: errorMessage
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    if (isSupabaseConfigured && supabase) {
      const { count, error } = await supabase
        .from('waitlist_entries')
        .select('id', { count: 'exact', head: true });

      if (!error && typeof count === 'number') {
        return NextResponse.json({
          totalCount: count + 250, // Base seed + live entries
          mode: 'supabase'
        });
      }
    }

    const fallbackStats = await getFallbackWaitlistStats();
    return NextResponse.json({
      totalCount: fallbackStats.totalCount + 250,
      mode: 'fallback'
    });
  } catch (error) {
    console.error('Waitlist GET stats error:', error);
    return NextResponse.json({ totalCount: 254, mode: 'fallback' });
  }
}
