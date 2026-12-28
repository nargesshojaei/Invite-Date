'use client'

import { useState } from 'react'

// متن دکمه با هر بار زدن عوض می‌شود
const TEXTS = ['نه','اگر بیام گوشی میزاری کناررررر' ,'حالا تعارف کردیم', 'شیر می‌خوری شیرررر', 'سیکتیر، کی خواست بیای', 'فرار کنننن فراررر 🏃']

export default function NoButton() {
  const [count, setCount] = useState(0)
  const [spot, setSpot] = useState(null)
  const running = count >= TEXTS.length - 1

  // پرش به یک نقطهٔ تصادفی داخل صفحه
  const run = (e) => {
    e.preventDefault()
    setSpot({
      left: Math.random() * Math.max(0, window.innerWidth - e.currentTarget.offsetWidth),
      top: Math.random() * Math.max(0, window.innerHeight - e.currentTarget.offsetHeight),
    })
  }

  return (
    <button
      type="button"
      style={spot ?? undefined}
      className={`cursor-pointer whitespace-nowrap rounded-2xl border-2 border-ink bg-white px-6 py-3 font-bold ${spot ? 'fixed z-10' : 'self-center'}`}
      onPointerEnter={running ? run : undefined}
      onPointerDown={running ? run : undefined}
      onClick={running ? run : () => setCount(count + 1)}
    >
      {TEXTS[count]}
    </button>
  )
}
