import type { IconType } from "react-icons"

export type SkillLevel = 'high' | 'medium' | 'low'

export interface StackItem {
  name: string
  level: SkillLevel
  icon: IconType
}
