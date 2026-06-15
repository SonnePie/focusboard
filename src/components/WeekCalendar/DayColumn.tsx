'use client'

import { Block } from '@/types'
import { HOURS_COUNT, PX_PER_HOUR } from '@/lib/constants'
import {CalendarBlock} from './CalendarBlock'

interface Props {
  dayIndex: number
  blocks: Block[]
  onDelete: (id: string) => void
}

export const DayColumn = ({ dayIndex, blocks, onDelete }: Props) => {
  return (
    <div
      className="border-r border-[#EEECE8] last:border-r-0 relative"
      style={{ height: HOURS_COUNT * PX_PER_HOUR }}
    >
      {Array.from({ length: HOURS_COUNT }, (_, i) => (
        <div
          key={i}
          className="border-b border-[#F3F1EB] absolute w-full"
          style={{ top: i * PX_PER_HOUR, height: PX_PER_HOUR }}
        />
      ))}

      {blocks.map((block) => (
        <CalendarBlock key={block.id} block={block} onDelete={onDelete} />
      ))}
    </div>
  )
}