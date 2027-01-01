import type { IconType } from 'react-icons'

export type SkillLevel = 'high' | 'medium' | 'low'
export type StackCategory =
  | 'frontend'
  | 'backend'
  | 'languages'
  | 'testing'
  | 'infrastructure'
  | 'stateManagement'
  | 'tools'

export interface StackItem {
  name: string
  level: SkillLevel
  category: StackCategory
  icon: IconType
}
