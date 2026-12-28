'use client'

import { useState } from 'react'
import { Page, Title, Button, Field, Progress, card, toEnglish, isPhone } from './ui'

const TYPES = [
  { id: 'date', title: 'قرار دوتایی 💘', text: 'یه کم رمانتیک، یه کم خوشمزه', color: 'bg-candy' },
  { id: 'party', title: 'دورهمی رفقا 🛹', text: 'برای آدمای همیشه‌پایه', color: 'bg-lime' },
]
const EMPTY = { name: '', phone: '' }

export default function Create() {
  const [step, setStep] = useState(0)
  const [type, setType] = useState('date')
  const [guests, setGuests] = useState([EMPTY])
  const [links, setLinks] = useState([])
  const [copied, setCopied] = useState('')
  const [host, setHost] = useState(EMPTY)
  const [status, setStatus] = useState({ loading: false, error: '' })

  const max = type === 'date' ? 1 : 5
  const complete = (p) => p.name.trim() && isPhone(p.phone)
  const editGuest = (i, key, value) =>
    setGuests(guests.map((g, n) => (n === i ? { ...g, [key]: value } : g)))
  const next = () => setStep(step + 1)

  async function send() {
    setStatus({ loading: true, error: '' })
    try {
      const res = await fetch('/api/invites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, guests, host }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setLinks(data.links)
      setStatus({ loading: false, error: '' })
      next()
    } catch (e) {
      setStatus({ loading: false, error: e.message || 'ارتباط برقرار نشد.' })
    }
  }

  async function copy(url) {
    await navigator.clipboard.writeText(url)
    setCopied(url)
  }

  // اگر مرورگر اشتراک‌گذاری نداشت، لینک کپی می‌شود
  function share({ name, url }) {
    if (navigator.share) navigator.share({ text: `${name}، یه دعوت‌نامه داری 👀`, url }).catch(() => {})
    else copy(url)
  }

  return (
    <Page>
      {step > 0 && step < 4 && (
        <Progress step={step} total={3} onBack={() => setStep(step - 1)} />
      )}

      {step === 0 && (
        <>
          <p className="mx-auto -rotate-3 rounded-lg border-2 border-ink bg-candy px-4 py-1 font-bold">تعارف کردم، دعوت  که نکردم</p>
          <Title text="دوست، رفیق، کراش یا هرکی که دلت می‌خواد.">یکی رو برای یه قرار دعوت کن 👀</Title>
          <Button onClick={next}>دعوتش کن ←</Button>
          <p className="text-center text-sm font-bold">نگران نباش، ردت نمی‌کنه :)</p>
        </>
      )}

      {step === 1 && (
        <>
          <Title text="نوع مأموریت رو انتخاب کن.">چه قراریه؟</Title>
          <div className="grid gap-4 md:grid-cols-2">
            {TYPES.map((t) => (
              <button key={t.id} className={`${card} ${t.color} min-h-36 cursor-pointer p-5 text-right`}
                onClick={() => { setType(t.id); if (t.id === 'date') setGuests(guests.slice(0, 1)); next() }}>
                <b className="font-title text-2xl">{t.title}</b>
                <span className="mt-2 block text-sm">{t.text}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <Title text="برای هر نفر یک لینک دعوت اختصاصی می‌سازیم.">کی رو دعوت می‌کنی؟</Title>
          {guests.map((g, i) => (
            <div key={i} className={`${card} space-y-3 bg-white/60 p-4`}>
              <Field label="اسم رفیق" placeholder="مثلاً سمیه" maxLength={20} value={g.name} onChange={(e) => editGuest(i, 'name', e.target.value)} />
              <Field label="شماره موبایل" type="tel" dir="ltr" placeholder="09121234567" value={g.phone} onChange={(e) => editGuest(i, 'phone', toEnglish(e.target.value))} />
              {guests.length > 1 && <button className="cursor-pointer text-sm text-fire" onClick={() => setGuests(guests.filter((_, n) => n !== i))}>✕ حذف</button>}
            </div>
          ))}
          {guests.length < max && <button className="cursor-pointer rounded-2xl border-2 border-dashed border-ink p-3 font-bold hover:bg-lime" onClick={() => setGuests([...guests, EMPTY])}>+ اضافه کردن یه رفیق دیگه</button>}
          <Button disabled={!guests.every(complete)} onClick={next}>همین خوبه ←</Button>
        </>
      )}

      {step === 3 && (
        <>
          <Title text="وقتی مهمونت قبول کنه، به همین شماره خبر می‌دیم.">حالا شماره‌ی خودت</Title>
          <Field label="اسم خودت" maxLength={20} value={host.name} onChange={(e) => setHost({ ...host, name: e.target.value })} />
          <Field label="شماره موبایل" type="tel" dir="ltr" placeholder="09121234567" value={host.phone} onChange={(e) => setHost({ ...host, phone: toEnglish(e.target.value) })} />
          {status.error && <p role="alert" className="text-center font-bold text-fire">{status.error}</p>}
          <Button disabled={!complete(host) || status.loading} onClick={send}>{status.loading ? 'در حال ارسال…' : 'دعوت‌نامه رو بفرست ←'}</Button>
        </>
      )}

      {step === 4 && (
        <>
          <Title text="با باز کردن لینک، هر کس دعوت‌نامهٔ خودش رو می‌بینه.">دعوت آماده‌ست ✅</Title>
          {links.map((l) => (
            <div key={l.url} className={`${card} space-y-3 bg-white/60 p-4`}>
              <b>{l.name}</b>
              <p dir="ltr" className="break-all rounded-xl border-2 border-dashed border-ink/40 p-2 text-sm">{l.url}</p>
              <div className="grid gap-3 sm:grid-cols-2">
                <Button className="bg-lime" onClick={() => copy(l.url)}>{copied === l.url ? 'کپی شد ✓' : 'کپی لینک'}</Button>
                <Button onClick={() => share(l)}>ارسال دعوت ↗</Button>
              </div>
              <p className="text-sm">{l.sent ? 'پیامک دعوت ثبت شد.' : 'پیامک نرفت؛ لینک رو خودت بفرست.'}</p>
            </div>
          ))}
        </>
      )}
    </Page>
  )
}
