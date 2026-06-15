import { Block, Subject } from '@/types'

export const DEMO_SUBJECTS: Subject[] = [
  { id: 'sub-1', name: 'JavaScript', colorIndex: 0 },
  { id: 'sub-2', name: 'React', colorIndex: 2 },
  { id: 'sub-3', name: 'TypeScript', colorIndex: 1 },
  { id: 'sub-4', name: 'CSS', colorIndex: 3 },
  { id: 'sub-5', name: 'LeetCode', colorIndex: 4 },
  { id: 'sub-6', name: 'Project', colorIndex: 8 },
]

export const DEMO_BLOCKS: Block[] = [
  { id: 'b-1',  day: 0, subjectId: 'sub-1', name: 'JavaScript', start: '07:00', duration: 90,  colorIndex: 0 },
  { id: 'b-2',  day: 0, subjectId: 'sub-2', name: 'React',      start: '09:00', duration: 90,  colorIndex: 2 },
  { id: 'b-3',  day: 0, subjectId: 'sub-5', name: 'LeetCode',   start: '11:00', duration: 60,  colorIndex: 4 },

  { id: 'b-4',  day: 1, subjectId: 'sub-1', name: 'JavaScript', start: '07:00', duration: 90,  colorIndex: 0 },
  { id: 'b-5',  day: 1, subjectId: 'sub-3', name: 'TypeScript', start: '09:00', duration: 60,  colorIndex: 1 },
  { id: 'b-6',  day: 1, subjectId: 'sub-6', name: 'Project',    start: '10:30', duration: 90,  colorIndex: 8 },

  { id: 'b-7',  day: 2, subjectId: 'sub-2', name: 'React',      start: '07:00', duration: 90,  colorIndex: 2 },
  { id: 'b-8',  day: 2, subjectId: 'sub-5', name: 'LeetCode',   start: '09:00', duration: 60,  colorIndex: 4 },
  { id: 'b-9',  day: 2, subjectId: 'sub-4', name: 'CSS',        start: '10:30', duration: 60,  colorIndex: 3 },

  { id: 'b-10', day: 3, subjectId: 'sub-1', name: 'JavaScript', start: '07:00', duration: 90,  colorIndex: 0 },
  { id: 'b-11', day: 3, subjectId: 'sub-3', name: 'TypeScript', start: '09:00', duration: 90,  colorIndex: 1 },
  { id: 'b-12', day: 3, subjectId: 'sub-5', name: 'LeetCode',   start: '11:00', duration: 60,  colorIndex: 4 },

  { id: 'b-13', day: 4, subjectId: 'sub-2', name: 'React',      start: '07:00', duration: 90,  colorIndex: 2 },
  { id: 'b-14', day: 4, subjectId: 'sub-6', name: 'Project',    start: '09:00', duration: 120, colorIndex: 8 },

  { id: 'b-15', day: 5, subjectId: 'sub-4', name: 'CSS',        start: '09:00', duration: 90,  colorIndex: 3 },
  { id: 'b-16', day: 5, subjectId: 'sub-6', name: 'Project',    start: '11:00', duration: 120, colorIndex: 8 },

  { id: 'b-17', day: 6, subjectId: 'sub-1', name: 'JavaScript', start: '09:00', duration: 60,  colorIndex: 0 },
  { id: 'b-18', day: 6, subjectId: 'sub-6', name: 'Project',    start: '10:30', duration: 120, colorIndex: 8 },
]