import type { OrderFormData } from './validations';
import { PLANS } from './constants';

export async function sendTelegramNotification(order: OrderFormData) {
  const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const TELEGRAM_CHANNEL_ID = process.env.TELEGRAM_CHANNEL_ID;

  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHANNEL_ID) {
    console.error("Missing Telegram Bot config");
    return { success: false, error: "Missing config" };
  }

  const plan = PLANS.find(p => p.id === order.planId);
  const planName = plan?.name || order.planId;
  const price = plan?.price || 0;
  
  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short'
  });
  
  const timestamp = formatter.format(new Date()) + ' IST';

  const message = `<b>🚨 NEW ORDER — THE CAPITAL GURU</b>

<b>📦 Plan:</b> ${planName}
<b>💰 Amount:</b> ₹${price.toLocaleString('en-IN')}

<b>👤 Name:</b> ${order.fullName}
<b>📧 Email:</b> ${order.email}
<b>📱 Mobile:</b> +91${order.mobile}
<b>💬 Telegram:</b> ${order.telegramId}

<b>🏦 UTR Number:</b> <code>${order.utrNumber}</code>
<b>⏰ Time:</b> ${timestamp}

✅ T&C Agreed: Yes
✅ SEBI Agreed: Yes

#order #pending #thecapitalguru`;

  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHANNEL_ID,
        text: message,
        parse_mode: 'HTML',
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Telegram API Error:", errText);
      return { success: false, error: errText };
    }

    const data = await res.json();
    return { success: true, messageId: data.result.message_id };
  } catch (error: any) {
    console.error("Failed to send Telegram message", error);
    return { success: false, error: error.message };
  }
}
