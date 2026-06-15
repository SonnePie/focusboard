import { DAY_SHORT, DAY_LONG } from '@/lib/constants'
import { Block } from '@/types'

interface Props {
  blocks: Block[]
}

export const CalendarHeader = ({ blocks }: Props) => {
  return (
    <div
      className="grid border-b border-[#EEECE8] bg-[#FAFAF8]"
      style={{ gridTemplateColumns: '48px repeat(7, 1fr)' }}
    >
      <div className="border-r border-[#EEECE8]" />
      {DAY_SHORT.map((d, i) => {
        const count = blocks.filter((b) => b.day === i).length
        return (
          <div key={i} className="px-3 py-2 border-r border-[#EEECE8] last:border-r-0">
            <div className="text-xs font-semibold text-[#2C2C2A]">{d}</div>
            <div className="text-[9px] uppercase tracking-wider text-[#C8C6C0] mt-0.5">
              {DAY_LONG[i]}
            </div>
            {count > 0 && (
              <div className="text-[9px] text-[#B4B2A9] mt-0.5">{count} blocks</div>
            )}
          </div>
        )
      })}
    </div>
  )
}