import type { Stack } from "@/domain/entities/Profile"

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