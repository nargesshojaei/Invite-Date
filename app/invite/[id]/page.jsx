import Guest from '@/components/Guest'

// صفحهٔ مهمان: /invite/شناسه
export default async function InvitePage({ params }) {
  const { id } = await params
  return <Guest id={id} />
}
