'use client'

import { useStore } from '@/store'
import { getTotalHours } from '@/lib/constants'
import {CalendarHeader} from './CalendarHeader'
import {TimeColumn} from './TimeColumn'
import {DayColumn} from './DayColumn'

export default function WeekCalendar() {
  const { blocks, deleteBlock } = useStore()

  const totalHours = getTotalHours(blocks)

  const blocksByDay = Array.from({ length: 7 }, (_, i) =>
    blocks.filter((b) => b.day === i)
  )

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#F7F5F0]">

      <div className="flex items-center justify-between px-5 py-3 border-b border-[#D3D1C7] shrink-0">
        <h1 className="text-lg font-semibold text-[#2C2C2A] tracking-tight">
          Learning<span className="text-[#1D9E75]">.</span>
        </h1>
        <span className="text-xs text-[#5F5E5A] bg-[#EEECE8] px-3 py-1 rounded">
          {totalHours}h / week
        </span>
      </div>

      <div className="flex-1 overflow-auto">
        <div className="bg-white border border-[#D3D1C7] rounded-lg overflow-hidden mx-4 my-4">

          <CalendarHeader blocks={blocks} />

          <div className="grid" style={{ gridTemplateColumns: '48px repeat(7, 1fr)' }}>
            <TimeColumn />
            {blocksByDay.map((dayBlocks, i) => (
              <DayColumn
                key={i}
                dayIndex={i}
                blocks={dayBlocks}
                onDelete={deleteBlock}
              />
            ))}
          </div>

        </div>
        <p className="text-[10px] text-[#C8C6C0] px-5 pb-4">Click a block to remove it</p>
      </div>

    </div>
  )
}