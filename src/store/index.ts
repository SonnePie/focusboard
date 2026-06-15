import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Subject, Block } from '@/types'
import { DEMO_SUBJECTS, DEMO_BLOCKS } from '@/lib/demoData'

interface Store {
  subjects: Subject[]
  blocks: Block[]
  addSubject: (subject: Subject) => void
  deleteSubject: (id: string) => void
  addBlock: (block: Block) => void
  deleteBlock: (id: string) => void
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      subjects: DEMO_SUBJECTS,
      blocks: DEMO_BLOCKS,

      addSubject: (subject) =>
        set((state) => ({ subjects: [...state.subjects, subject] })),

      deleteSubject: (id) =>
        set((state) => ({
          subjects: state.subjects.filter((s) => s.id !== id),
          blocks: state.blocks.filter((b) => b.subjectId !== id),
        })),

      addBlock: (block) =>
        set((state) => ({ blocks: [...state.blocks, block] })),

      deleteBlock: (id) =>
        set((state) => ({ blocks: state.blocks.filter((b) => b.id !== id) })),
    }),
    { name: 'focusboard-storage' }
  )
)