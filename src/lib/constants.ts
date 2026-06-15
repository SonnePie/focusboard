export const COLORS = [
  { bg: '#E6F1FB', tc: '#0C447C' },
  { bg: '#FAECE7', tc: '#712B13' },
  { bg: '#EEEDFE', tc: '#3C3489' },
  { bg: '#EAF3DE', tc: '#27500A' },
  { bg: '#FAEEDA', tc: '#633806' },
  { bg: '#E1F5EE', tc: '#085041' },
  { bg: '#FCEBEB', tc: '#791F1F' },
  { bg: '#EEEDFE', tc: '#26215C' },
  { bg: '#EAF3DE', tc: '#3B6D11' },
  { bg: '#F1EFE8', tc: '#444441' },
  { bg: '#FBEAF0', tc: '#72243E' },
]

export const DAY_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const DAY_LONG = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export const START_HOUR = 7
export const HOURS_COUNT = 13
export const PX_PER_HOUR = 64
export const BLOCK_GAP = 4

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

export function formatDuration(minutes: number): string {
  if (minutes >= 60) {
    const h = Math.floor(minutes / 60)
    const m = minutes % 60
    return m ? `${h}h ${m}m` : `${h}h`
  }
  return `${minutes}m`
}

export function getTotalHours(blocks: { duration: number }[]): string {
  const total = blocks.reduce((sum, b) => sum + b.duration, 0)
  return (total / 60).toFixed(1).replace('.0', '')
}