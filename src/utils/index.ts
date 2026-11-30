export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ')

export const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }) + ' UTC' : 'unavailable'

export const base = import.meta.env.BASE_URL
export const asset = (p: string) => base + p.replace(/^\//, '')
