import { Block } from '@/types'
import { COLORS, PX_PER_HOUR, BLOCK_GAP, START_HOUR, timeToMinutes, formatDuration } from '@/lib/constants'

interface CalendarBlockProps {
  block: Block
  onDelete: (id: string) => void
}

export const CalendarBlock = ({ block, onDelete }: CalendarBlockProps) => {
  const color = COLORS[block.colorIndex ?? 0]
  const top = (timeToMinutes(block.start) - START_HOUR * 60) / 60 * PX_PER_HOUR
  const height = Math.max(block.duration / 60 * PX_PER_HOUR - BLOCK_GAP, 18)

  return (
    <div
      className="absolute left-1 right-1 rounded-md px-2 py-1 cursor-pointer transition-opacity hover:opacity-75 overflow-hidden"
      style={{ top, height, background: color.bg }}
      onClick={() => onDelete(block.id)}
    >
      <div
        className="text-[10px] font-medium truncate leading-tight"
        style={{ color: color.tc }}
      >
        {block.name}
      </div>
      {height >= 36 && (
        <div
          className="text-[9px] mt-0.5 opacity-60"
          style={{ color: color.tc }}
        >
          {block.start} · {formatDuration(block.duration)}
        </div>
      )}
    </div>
  )
}