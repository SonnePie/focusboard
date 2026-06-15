'use client'

import { useState } from 'react'
import { useStore } from '@/store'
import { COLORS, DAY_LONG, formatDuration } from '@/lib/constants'
import { Block, Subject } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function Sidebar() {
  const { subjects, blocks, addSubject, deleteSubject, addBlock } = useStore()

  const [subjectName, setSubjectName] = useState('')
  const [selectedColor, setSelectedColor] = useState(0)
  const [subjectOpen, setSubjectOpen] = useState(false)

  const [blockOpen, setBlockOpen] = useState(false)
  const [blockName, setBlockName] = useState('')
  const [blockDay, setBlockDay] = useState(0)
  const [blockStart, setBlockStart] = useState('09:00')
  const [blockDuration, setBlockDuration] = useState(60)
  const [blockColorIndex, setBlockColorIndex] = useState(0)

  const handleAddSubject = () => {
    if (!subjectName.trim()) return
    const subject: Subject = {
      id: crypto.randomUUID(),
      name: subjectName.trim(),
      colorIndex: selectedColor,
    }
    addSubject(subject)
    setSubjectName('')
    setSelectedColor(0)
    setSubjectOpen(false)
  }

  const handleAddBlock = () => {
    if (!blockName.trim()) return
    const block: Block = {
      id: crypto.randomUUID(),
      day: blockDay,
      subjectId: subjects[0]?.id ?? '',
      name: blockName.trim(),
      start: blockStart,
      duration: blockDuration,
      colorIndex: blockColorIndex,
    }
    addBlock(block)
    setBlockName('')
    setBlockDay(0)
    setBlockStart('09:00')
    setBlockDuration(60)
    setBlockOpen(false)
  }

  const totalMinutes = blocks.reduce((sum, b) => sum + b.duration, 0)

  return (
    <aside className="w-56 h-screen border-r border-[#D3D1C7] bg-[#F7F5F0] flex flex-col shrink-0">

      <div className="px-4 py-4 border-b border-[#EEECE8]">
        <div className="text-sm font-semibold text-[#2C2C2A] tracking-tight">
          Focus<span className="text-[#1D9E75]">Board</span>
        </div>
        <div className="text-[10px] text-[#B4B2A9] mt-0.5">
          {formatDuration(totalMinutes)} / week
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 flex flex-col gap-1">
        <div className="text-[9px] uppercase tracking-widest text-[#C8C6C0] px-1 mb-1">
          Subjects
        </div>
        {subjects.map((s) => {
          const color = COLORS[s.colorIndex ?? 0]
          const count = blocks.filter((b) => b.subjectId === s.id).length
          return (
            <div
              key={s.id}
              className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-[#EEECE8] group transition-colors"
            >
              <div
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: color.tc }}
              />
              <span className="text-xs text-[#2C2C2A] flex-1 truncate">{s.name}</span>
              {count > 0 && (
                <span className="text-[9px] text-[#B4B2A9]">{count}</span>
              )}
              <button
                onClick={() => deleteSubject(s.id)}
                className="opacity-0 group-hover:opacity-100 text-[#B4B2A9] hover:text-[#E24B4A] text-xs transition-opacity"
              >
                ✕
              </button>
            </div>
          )
        })}

        {subjectOpen ? (
          <div className="mt-2 flex flex-col gap-2 bg-white border border-[#D3D1C7] rounded-lg p-3">
            <Input
              placeholder="Subject name"
              value={subjectName}
              onChange={(e) => setSubjectName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAddSubject()}
              className="h-7 text-xs"
              autoFocus
            />
            <div className="flex flex-wrap gap-1.5">
              {COLORS.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedColor(i)}
                  className="w-5 h-5 rounded transition-all"
                  style={{
                    background: c.bg,
                    outline: selectedColor === i ? `2px solid ${c.tc}` : 'none',
                    outlineOffset: '1px',
                  }}
                />
              ))}
            </div>
            <div className="flex gap-1.5">
              <Button size="sm" className="flex-1 h-7 text-xs bg-[#2C2C2A] hover:bg-[#444441]" onClick={handleAddSubject}>
                Add
              </Button>
              <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => setSubjectOpen(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setSubjectOpen(true)}
            className="mt-1 text-left text-xs text-[#B4B2A9] hover:text-[#5F5E5A] px-2 py-1.5 transition-colors"
          >
            + Add subject
          </button>
        )}
      </div>

      <div className="px-3 py-3 border-t border-[#EEECE8]">
        {blockOpen ? (
          <div className="flex flex-col gap-2 bg-white border border-[#D3D1C7] rounded-lg p-3">
            <div className="text-xs font-medium text-[#2C2C2A]">New block</div>

            <Input
              placeholder="Name"
              value={blockName}
              onChange={(e) => setBlockName(e.target.value)}
              className="h-7 text-xs"
              autoFocus
            />

            <select
              value={blockDay}
              onChange={(e) => setBlockDay(Number(e.target.value))}
              className="w-full h-7 text-xs border border-[#D3D1C7] rounded-md px-2 bg-white text-[#2C2C2A]"
            >
              {DAY_LONG.map((d, i) => (
                <option key={i} value={i}>{d}</option>
              ))}
            </select>

            <div className="flex gap-1.5">
              <input
                type="time"
                value={blockStart}
                onChange={(e) => setBlockStart(e.target.value)}
                className="flex-1 h-7 text-xs border border-[#D3D1C7] rounded-md px-2 bg-white text-[#2C2C2A]"
              />
              <input
                type="number"
                value={blockDuration}
                onChange={(e) => setBlockDuration(Number(e.target.value))}
                min={15}
                max={240}
                step={15}
                className="w-16 h-7 text-xs border border-[#D3D1C7] rounded-md px-2 bg-white text-[#2C2C2A]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {COLORS.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setBlockColorIndex(i)}
                  className="w-5 h-5 rounded transition-all"
                  style={{
                    background: c.bg,
                    outline: blockColorIndex === i ? `2px solid ${c.tc}` : 'none',
                    outlineOffset: '1px',
                  }}
                />
              ))}
            </div>

            <div className="flex gap-1.5">
              <Button size="sm" className="flex-1 h-7 text-xs bg-[#2C2C2A] hover:bg-[#444441]" onClick={handleAddBlock}>
                Add
              </Button>
              <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => setBlockOpen(false)}>
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <Button
            className="w-full h-8 text-xs bg-[#2C2C2A] hover:bg-[#444441] text-[#F7F5F0]"
            onClick={() => setBlockOpen(true)}
          >
            + New block
          </Button>
        )}
      </div>
    </aside>
  )
}