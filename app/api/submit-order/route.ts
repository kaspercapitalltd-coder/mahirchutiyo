import { NextResponse } from 'next/server';
import { orderSchema } from '@/lib/validations';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import { sendTelegramNotification } from '@/lib/telegram';
import { PLANS } from '@/lib/constants';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // 1. Validate payload
    const validation = orderSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, errors: validation.error.format() },
        { status: 400 }
      );
    }
    const data = validation.data;
    
    // 2. Client info
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
    const userAgent = req.headers.get('user-agent') || 'unknown';
    
    // 3. Plan details
    const plan = PLANS.find(p => p.id === data.planId);
    if (!plan) {
      return NextResponse.json({ success: false, error: 'Invalid plan' }, { status: 400 });
    }

    // 4. Supabase Client
    const supabase = await createServerSupabaseClient();
    
    // Basic Rate Limiting Check (duplicate UTR)
    const { data: existing, error: findError } = await supabase
      .from('orders')
      .select('id')
      .eq('utr_number', data.utrNumber)
      .single();

    if (existing) {
      return NextResponse.json(
        { success: false, error: 'This UTR has already been submitted.' },
        { status: 400 }
      );
    }
    
    // 5. Insert Order
    const dbPayload = {
      plan_name: data.planId,
      plan_price: plan.price,
      plan_duration: plan.duration,
      full_name: data.fullName,
      email: data.email,
      mobile: data.mobile,
      telegram_id: data.telegramId,
      utr_number: data.utrNumber,
      payment_method: 'UPI',
      status: 'pending',
      ip_address: ip,
      user_agent: userAgent,
      agreed_terms: data.agreedTerms,
      agreed_sebi: data.agreedSebi,
    };
    
    const { data: insertedOrder, error: insertError } = await supabase
      .from('orders')
      .insert(dbPayload)
      .select('id')
      .single();
      
    if (insertError) {
      console.error('Supabase Insert Error:', insertError);
      return NextResponse.json(
        { success: false, error: 'Failed to process order. Please try again.' },
        { status: 500 }
      );
    }

    // 6. Notify Telegram
    // Even if this fails, we return success so user doesn't retry
    await sendTelegramNotification(data);

    return NextResponse.json({ success: true, orderId: insertedOrder.id });
  } catch (error: any) {
    console.error('Order Submission Error:', error);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
