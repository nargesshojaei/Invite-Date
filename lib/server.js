// ابزارهای سمت سرور
export const PLACE = 'خونهٔ عرفان و دریا'
export const TIMES = ['۱۳:۰۰', '۱۵:۳۰', '۱۸:۰۰', '۲۰:۰۰', '۲۱:۳۰', '۲۳:۰۰']

import { Redis } from '@upstash/redis'

const redis = Redis.fromEnv()

// هر دعوت ۳۰ روز نگه داشته می‌شود
export const saveInvite = (id, invite) =>
  redis.set(`invite:${id}`, invite, { ex: 60 * 60 * 24 * 30 })
export const getInvite = (id) => redis.get(`invite:${id}`)




const hits = (globalThis.hits ??= new Map())

export const isPhone = (p) => /^09\d{9}$/.test(p)
export const clean = (s) => String(s ?? '').replace(/[^\p{L}\p{M}\s\u200c]/gu, '').trim().slice(0, 20)
export const fail = (error, status) => Response.json({ error }, { status })

// محدودیت ساده جلوی مزاحمت پیامکی
export function limited(key, max = 5) {
  const now = Date.now()
  const list = (hits.get(key) ?? []).filter((t) => now - t < 3_600_000)
  hits.set(key, [...list, now])
  return list.length >= max
}

export async function sendSms(receptor, message) {
  const { KAVENEGAR_KEY: key, KAVENEGAR_SENDER: sender } = process.env
  if (!key) return console.log(`[SMS آزمایشی] ${receptor}: ${message}`)
  const body = new URLSearchParams({ receptor, message })
  if (sender) body.set('sender', sender)
  const res = await fetch(`https://api.kavenegar.com/v1/${key}/sms/send.json`, { method: 'POST', body })
  if (!res.ok) throw new Error('sms failed')
}
