'use client'

// اجزای مشترک
export const card = 'rounded-3xl border-2 border-ink shadow-[4px_5px_0] shadow-ink'

export function Button({ className = 'bg-fire', ...props }) {
  return <button className={`${card} w-full cursor-pointer p-4 font-bold transition active:translate-y-1 disabled:opacity-40 ${className}`} {...props} />
}

export function Field({ label, ...props }) {
  return (
    <label className="block text-sm font-bold">
      {label}
      <input className="mt-1 w-full rounded-xl border-2 border-ink bg-white p-3 text-base outline-fire" {...props} />
    </label>
  )
}

export function Title({ children, text }) {
  return (
    <header className="text-center">
      <h1 className="font-title text-4xl leading-snug sm:text-5xl">{children}</h1>
      {text && <p className="mt-2 leading-7 opacity-75">{text}</p>}
    </header>
  )
}

// قاب صفحه: موبایل، تبلت و لپ‌تاپ
export function Page({ children }) {
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden p-4">
      <div className="absolute -top-16 left-1/4 h-28 w-64 -rotate-12 rounded-full border-2 border-ink bg-lime" />
      <div className="absolute -bottom-20 -right-12 size-48 rounded-full border-2 border-ink bg-candy md:size-72" />
      <section className="relative flex w-full max-w-md flex-col gap-5 py-10 md:max-w-xl">{children}</section>
    </main>
  )
}

// نوار مرحله‌ها
export function Progress({ step, total, onBack }) {
  return (
    <nav>
      <div className="flex justify-between text-sm font-bold">
        {onBack ? <button className="cursor-pointer" onClick={onBack}>→ قبلی</button> : <span />}
        <span>مرحله {step.toLocaleString('fa')} از {total.toLocaleString('fa')}</span>
      </div>
      <div className="mt-2 h-3 rounded-full border-2 border-ink">
        <div className="h-full rounded-full bg-fire transition-all" style={{ width: `${(step / total) * 100}%` }} />
      </div>
    </nav>
  )
}

// تبدیل ارقام فارسی و عربی به انگلیسی
export const toEnglish = (s) => s.replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 0xf)
export const isPhone = (p) => /^09\d{9}$/.test(p)
