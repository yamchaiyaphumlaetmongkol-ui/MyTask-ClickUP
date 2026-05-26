import { schedule } from '@netlify/functions';

// รันตอน 17:00 UTC ซึ่งตรงกับ เที่ยงคืน 00:00 ของเวลาไทย (UTC+7)
export const handler = schedule('0 17 * * *', async (event) => {
  // ใช้ URL ปัจจุบันของเว็บ (Netlify มักจะใส่ URL ให้ใน process.env.URL)
  // หากไม่มีให้ fallback ไปที่ค่าเริ่มต้น (ต้องมั่นใจว่าตอน deploy มีค่า URL นี้)
  const siteUrl = process.env.URL || process.env.NEXT_PUBLIC_SITE_URL;
  
  if (!siteUrl) {
    console.error('Missing site URL environment variable.');
    return { statusCode: 500 };
  }

  try {
    const response = await fetch(`${siteUrl}/api/cron/sync-tasks`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.CRON_SECRET}`,
      },
    });

    if (!response.ok) {
      console.error(`Failed to trigger task. Status: ${response.status}`, await response.text());
      return { statusCode: response.status };
    }

    console.log('Midnight task triggered successfully');
  } catch (error) {
    console.error('Error triggering midnight task:', error);
    return { statusCode: 500 };
  }

  return { statusCode: 200 };
});
