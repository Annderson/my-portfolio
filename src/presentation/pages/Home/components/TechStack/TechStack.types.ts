import type { Stack } from "@/domain/entities/Profile"

export type SkillLevel = 'high' | 'medium' | 'low'

export interface StackItem {
  name: string
  level: SkillLevel
}

export interface StackContainerProps {
  $isVisible: boolean
}

export interface StackItemProps {
  $level: 'high' | 'medium' | 'low'
  $fontSize: string
  $index: number
}

export interface TechStackProps {
  stack: Stack
}