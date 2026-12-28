import { saveInvite, isPhone, clean, fail, limited, sendSms } from '@/lib/server'

// ساخت دعوت و ارسال پیامک
export async function POST(request) {
  const { type, host, guests } = await request.json().catch(() => ({}))
  const valid = host && isPhone(host.phone) && clean(host.name) && Array.isArray(guests) &&
    guests.length >= 1 && guests.length <= 5 && guests.every((g) => clean(g?.name) && isPhone(g.phone))
  if (!valid) return fail('اطلاعات کامل یا درست نیست.', 400)
  const ip = request.headers.get('x-forwarded-for') ?? 'local'
  if (limited(ip) || limited(host.phone)) return fail('زیادی دعوت کردی! یک ساعت دیگر بیا.', 429)

  const links = []
  for (const g of guests) {
    const id = crypto.randomUUID()
    const invite = { type, host: { name: clean(host.name), phone: host.phone }, guest: clean(g.name) }
    await saveInvite(id, invite)

    const site = process.env.SITE_URL || new URL(request.url).origin
    const url = `${site}/invite/${id}`


    const sent = await sendSms(g.phone, `${invite.guest} جان، ${invite.host.name} دعوتت کرده 👀\n${url}`).then(() => true, () => false)
    links.push({ name: invite.guest, url, sent })
  }
  return Response.json({ links })
}
