const KST_OFFSET = 9 * 60 * 60 * 1000
const DAY = 24 * 60 * 60 * 1000
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

type Parts = { year: number; month: number; day: number; hour: number; minute: number }

/** 'YYYY-MM-DD' 또는 'YYYY-MM-DDTHH:mm' (한국 시간) */
function parse(value: string): Parts & { hasTime: boolean } {
  const [date, time] = value.split('T')
  const [year, month, day] = date.split('-').map(Number)
  const [hour, minute] = time ? time.split(':').map(Number) : [0, 0]
  return { year, month, day, hour, minute, hasTime: Boolean(time) }
}

function kstParts(now: Date): Parts {
  const k = new Date(now.getTime() + KST_OFFSET)
  return {
    year: k.getUTCFullYear(),
    month: k.getUTCMonth() + 1,
    day: k.getUTCDate(),
    hour: k.getUTCHours(),
    minute: k.getUTCMinutes(),
  }
}

/** 시간이 없으면 그날 23:59:59까지로 본다. */
export function endOf(value: string): Date {
  const p = parse(value)
  const ms = p.hasTime
    ? Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, 59)
    : Date.UTC(p.year, p.month - 1, p.day, 23, 59, 59)
  return new Date(ms - KST_OFFSET)
}

export function startOf(value: string): Date {
  const p = parse(value)
  return new Date(Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - KST_OFFSET)
}

/** 한국 날짜 기준으로 오늘부터 며칠 남았는지. 지난 날짜는 음수. */
export function daysUntil(value: string, now: Date): number {
  const d = parse(value)
  const n = kstParts(now)
  return Math.round(
    (Date.UTC(d.year, d.month - 1, d.day) - Date.UTC(n.year, n.month - 1, n.day)) / DAY,
  )
}

/** '12.7(월)', 시간이 있으면 '12.7(월) 23:59' */
export function formatDate(value: string, { withTime = false } = {}): string {
  const p = parse(value)
  const weekday = WEEKDAYS[new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay()]
  const date = `${p.month}.${p.day}(${weekday})`
  if (!withTime || !p.hasTime) return date
  return `${date} ${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`
}

/** 한국 날짜 'YYYY-MM-DD' */
export function toDateKey(now: Date): string {
  const p = kstParts(now)
  return `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`
}

/** 'YYYY-MM-DD'(시간이 붙어 있어도 됨)에서 n일 더한 날짜 */
export function addDays(value: string, n: number): string {
  const p = parse(value)
  const d = new Date(Date.UTC(p.year, p.month - 1, p.day + n))
  return d.toISOString().slice(0, 10)
}

/** '12.4(금)', '11.3(화) ~ 11.20(금)', 끝이나 시작만 있으면 '~ 11.20(금)', '11.3(화) ~' */
export function formatRange(start?: string, end?: string): string | null {
  if (start && end)
    return start === end ? formatDate(start) : `${formatDate(start)} ~ ${formatDate(end)}`
  if (end) return `~ ${formatDate(end)}`
  if (start) return `${formatDate(start)} ~`
  return null
}
