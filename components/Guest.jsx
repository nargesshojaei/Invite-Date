'use client'

import { useEffect, useState } from 'react'
import { Page, Title, Button, Progress, card } from './ui'
import NoButton from './NoButton'

const PLACE = 'خونهٔ عرفان و دریا'
const TIMES = ['۱۳:۰۰', '۱۵:۳۰', '۱۸:۰۰', '۲۰:۰۰', '۲۱:۳۰', '۲۳:۰۰']

// گزینه‌های الکی: بعد از زدن، متنشان عوض می‌شود
const FAKES = [
  { title: 'پیاده‌روی 🚶', joke: 'پیاده‌روی؟ امروز نه 😄' },
  { title: 'کافه ☕', joke: 'کافه؟ پیشنهاد بهتر داریم…' },
]

// شش روز آینده با تقویم شمسی
const DAYS = Array.from({ length: 6 }, (_, i) => {
  const d = new Date()
  d.setDate(d.getDate() + i + 1)
  return d.toLocaleDateString('fa-IR', { weekday: 'long', day: 'numeric', month: 'long' })
})

const pick = (active) => `${card} cursor-pointer p-4 font-bold ${active ? 'bg-fire' : 'bg-white/70'}`

export default function Guest({ id }) {
  const [invite, setInvite] = useState(null)
  const [step, setStep] = useState(1)
  const [jokes, setJokes] = useState([])
  const [day, setDay] = useState('')
  const [time, setTime] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')
  const url = `/api/invites/${encodeURIComponent(id)}`

  async function request(path, options) {
    const res = await fetch(path, options)
    const data = await res.json()
    if (!res.ok) throw new Error(data.error)
    return data
  }

  useEffect(() => {
    request(url).then(setInvite).catch((e) => setError(e.message))
  }, [url])

  // تأیید نهایی و خبر دادن به دعوت‌کننده
  async function accept() {
    setSending(true)
    setError('')
    try {
      await request(`${url}/accept`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ day, time }),
      })
      setStep(6)
    } catch (e) {
      setError(e.message)
    } finally {
      setSending(false)
    }
  }

  if (!invite) return <Page><Title>{error || 'یه لحظه…'}</Title></Page>

  const summary = [['📅 تاریخ', day], ['⏰ ساعت', time], ['👀 همراه', invite.host], ['📍 محل', PLACE]]

  return (
    <Page>
      {step < 6 && <Progress step={step} total={5} onBack={step > 2 ? () => setStep(step - 1) : undefined} />}

      {step === 1 && (
        <div className={`${card} flex flex-col gap-5 bg-white/80 p-5`}>
          <Title text="پایه‌ای؟">{invite.guest} جان، {invite.host} برای یه {invite.type === 'date' ? 'قرار' : 'دورهمی'} دعوتت کرده!</Title>
          <Button className="bg-lime" onClick={() => setStep(2)}>بله، بریم! 🥳</Button>
          <NoButton />
        </div>
      )}

      {step === 2 && (
        <>
          <Title text="سه گزینه داریم؛ ولی کائنات نظر دیگه‌ای داره.">حالا کجا بریم؟</Title>
          <div className="grid grid-cols-2 gap-4">
            {FAKES.map((f, i) => (
              <button key={f.title} className={pick(false)} onClick={() => setJokes([...jokes, i])}>
                {jokes.includes(i) ? f.joke : f.title}
              </button>
            ))}
            <button className={`${pick(true)} col-span-2 py-8 text-xl`} onClick={() => setStep(3)}>🏠 {PLACE}</button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <Title text="اول روز قرار رو انتخاب کن.">حالا کی بریم؟</Title>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {DAYS.map((d) => <button key={d} className={pick(d === day)} onClick={() => setDay(d)}>{d}</button>)}
          </div>
          <Button disabled={!day} onClick={() => setStep(4)}>انتخاب ساعت ←</Button>
        </>
      )}

      {step === 4 && (
        <>
          <Title text={day}>چه ساعتی می‌چسبه؟</Title>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {TIMES.map((t) => <button key={t} className={pick(t === time)} onClick={() => setTime(t)}>{t}</button>)}
          </div>
          <Button disabled={!time} onClick={() => setStep(5)}>جمع‌بندی قرار ←</Button>
        </>
      )}

      {step >= 5 && (
        <>
          <Title>{step === 5 ? 'پس قرار شد:' : 'ایول! می‌بینمت 😍'}</Title>
          <dl className={`${card} space-y-3 bg-white/80 p-4`}>
            {summary.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-ink bg-cream p-3">
                <dt className="text-sm opacity-60">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          {error && <p role="alert" className="text-center font-bold text-fire">{error}</p>}
          {step === 5 && <Button disabled={sending} onClick={accept}>{sending ? 'در حال ثبت…' : 'تأیید نهایی ←'}</Button>}
        </>
      )}
    </Page>
  )
}
