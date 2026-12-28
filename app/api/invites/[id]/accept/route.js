import { getInvite, fail, sendSms, PLACE, TIMES } from '@/lib/server'

// قبول دعوت و خبر دادن به دعوت‌کننده
export async function POST(request, { params }) {
  const { id } = await params
const invite = await getInvite(id)
  if (!invite) return fail('این دعوت پیدا نشد.', 404)
  if (invite.accepted) return Response.json({ ok: true })

  const body = await request.json().catch(() => ({}))
  const day = String(body.day ?? '').slice(0, 30).replace(/[^\p{L}\p{M}\p{N}\s\u200c]/gu, '')
  if (!day || !TIMES.includes(body.time)) return fail('روز و ساعت را انتخاب کن.', 400)

  try {
    await sendSms(invite.host.phone, `مژده! ${invite.guest} قبول کرد 🎉 ${day} ساعت ${body.time}، ${PLACE}`)
   await saveInvite(id, invite)
    return Response.json({ ok: true })
  } catch {
    return fail('خبر دادن ناموفق بود. دوباره بزن.', 502)
  }
}
