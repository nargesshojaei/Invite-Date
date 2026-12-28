import { invites, fail } from '@/lib/server'

// اطلاعات دعوت برای مهمان (بدون شماره‌ها)
export async function GET(_, { params }) {
  const invite = invites.get((await params).id)
  if (!invite) return fail('این دعوت پیدا نشد.', 404)
  return Response.json({ type: invite.type, guest: invite.guest, host: invite.host.name })
}
