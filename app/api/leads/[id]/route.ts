import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .eq('id', params.id)
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { follow_up_date, booking_date, ...leadData } = body;

    const { data, error } = await supabase
      .from('leads')
      .update({
        ...leadData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', params.id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // Update or create follow-up record if dates are provided
    if (follow_up_date || booking_date) {
      const { data: existingFollowUp } = await supabase
        .from('follow_ups')
        .select('id')
        .eq('lead_id', params.id)
        .single();

      if (existingFollowUp) {
        await supabase
          .from('follow_ups')
          .update({
            follow_up_date: follow_up_date || null,
            booking_date: booking_date || null,
            updated_at: new Date().toISOString(),
          })
          .eq('lead_id', params.id);
      } else {
        await supabase.from('follow_ups').insert([
          {
            lead_id: params.id,
            follow_up_date: follow_up_date || null,
            booking_date: booking_date || null,
            reminder_enabled: true,
            follow_up_status: 'Pending',
            booking_status: 'Pending',
          },
        ]);
      }
    }

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { error } = await supabase.from('leads').delete().eq('id', params.id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
