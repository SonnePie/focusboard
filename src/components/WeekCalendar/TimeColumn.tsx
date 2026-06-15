import { START_HOUR, HOURS_COUNT, PX_PER_HOUR } from '@/lib/constants'

export const TimeColumn = () => {
  return (
    <div className="border-r border-[#EEECE8]">
      {Array.from({ length: HOURS_COUNT }, (_, i) => (
        <div
          key={i}
          className="border-b border-[#F3F1EB] flex items-start pt-1 px-1"
          style={{ height: PX_PER_HOUR }}
        >
          <span className="text-[9px] text-[#C8C6C0] font-medium">
            {String(START_HOUR + i).padStart(2, '0')}:00
          </span>
        </div>
      ))}
    </div>
  )
}