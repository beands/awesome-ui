import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Утилита для объединения CSS классов с помощью clsx и tailwind-merge
 * Позволяет эффективно объединять классы Tailwind CSS
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Утилита для создания вариантов компонентов
 * Основана на class-variance-authority
 */
export function createVariants<T extends Record<string, any>>(
  variants: T
): T {
  return variants
}

/**
 * Утилита для создания CSS переменных
 */
export function createCSSVariables(variables: Record<string, string>): string {
  return Object.entries(variables)
    .map(([key, value]) => `--${key}: ${value};`)
    .join('\n')
}

/**
 * Утилита для форматирования размеров
 */
export function formatSize(size: number | string): string {
  if (typeof size === 'number') {
    return `${size}px`
  }
  return size
}

/**
 * Утилита для проверки поддержки функций браузера
 */
export function supportsFeature(feature: string): boolean {
  if (typeof window === 'undefined') return false
  
  switch (feature) {
    case 'intersection-observer':
      return 'IntersectionObserver' in window
    case 'resize-observer':
      return 'ResizeObserver' in window
    case 'match-media':
      return 'matchMedia' in window
    default:
      return false
  }
}
