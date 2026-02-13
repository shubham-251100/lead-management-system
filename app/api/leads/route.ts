import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    let query = supabase.from('leads').select('*, follow_ups(follow_up_date, booking_date)');

    // Apply filters
    const status = searchParams.get('status');
    if (status) {
      query = query.eq('status', status);
    }

    const source = searchParams.get('source');
    if (source) {
      query = query.eq('source', source);
    }

    const destination = searchParams.get('destination');
    if (destination) {
      query = query.ilike('destination', `%${destination}%`);
    }

    const budgetMin = searchParams.get('budgetMin');
    if (budgetMin) {
      query = query.gte('budget', parseInt(budgetMin));
    }

    const budgetMax = searchParams.get('budgetMax');
    if (budgetMax) {
      query = query.lte('budget', parseInt(budgetMax));
    }

    const search = searchParams.get('search');
    if (search) {
      query = query.or(
        `name.ilike.%${search}%,email.ilike.%${search}%,mobile.ilike.%${search}%`
      );
    }

    const dateFrom = searchParams.get('dateFrom');
    if (dateFrom) {
      query = query.gte('created_at', dateFrom);
    }

    const dateTo = searchParams.get('dateTo');
    if (dateTo) {
      query = query.lte('created_at', dateTo);
    }

    // Apply sorting
    const sortBy = searchParams.get('sortBy') || 'created_at';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    query = query.order(sortBy, { ascending: sortOrder === 'asc' });

    const { data, error } = await query;

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // Map follow_ups data to lead object
    const mappedData = data?.map((lead: any) => ({
      ...lead,
      follow_up_date: lead.follow_ups?.[0]?.follow_up_date,
      booking_date: lead.follow_ups?.[0]?.booking_date,
    })) || [];

    return NextResponse.json(mappedData);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { data, error } = await supabase
      .from('leads')
      .insert([
        {
          name: body.name,
          email: body.email,
          mobile: body.mobile,
          status: body.status,
          source: body.source,
          budget: body.budget,
          destination: body.destination,
          number_of_travelers: body.number_of_travelers,
          notes: body.notes,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // Create follow-up record if dates are provided
    if (body.follow_up_date || body.booking_date) {
      await supabase.from('follow_ups').insert([
        {
          lead_id: data.id,
          follow_up_date: body.follow_up_date || null,
          booking_date: body.booking_date || null,
          reminder_enabled: true,
          follow_up_status: 'Pending',
          booking_status: 'Pending',
        },
      ]);
    }

    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}
