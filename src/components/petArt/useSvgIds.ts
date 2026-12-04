import { useId } from 'react'
import type { PetMood } from '../PetAvatar'

export interface RealisticPetSvgProps {
  mood?: PetMood
  className?: string
}

/**
 * Generates collision-free SVG gradient/clip IDs per mounted avatar instance so
 * rendering all 33 pets at once in PetSelectorModal never shares <defs> IDs.
 */
export function useSvgIds() {
  const raw = useId()
  const prefix = `pet-${raw.replace(/[^a-zA-Z0-9]/g, '')}`
  return (name: string) => `${prefix}-${name}`
}
