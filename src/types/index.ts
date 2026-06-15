export interface Subject {
  id: string
  name: string
  colorIndex: number
}

export interface Block {
  id: string
  day: number
  subjectId: string
  name: string
  start: string
  duration: number
  colorIndex: number
}

export interface AppState {
  subjects: Subject[]
  blocks: Block[]
}