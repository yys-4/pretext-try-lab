/**
 * PretextIsland.ts — Shared Pretext bootstrap + cache manager
 * 
 * Module ini menyediakan interface terpusat untuk @chenglou/pretext
 * dengan caching layer tambahan dan cleanup otomatis saat navigasi.
 */

import {
  prepare,
  prepareWithSegments,
  layout,
  layoutNextLine,
  walkLineRanges,
  clearCache,
  setLocale,
} from '@chenglou/pretext'

import type { PreparedText, PreparedTextWithSegments, LayoutResult, LayoutLineRange, LayoutCursor, LayoutLine } from '@chenglou/pretext'

// Set locale ke Indonesian untuk proper text segmentation
setLocale('id-ID')

// ============================================
// FONTS — Central font string definitions
// ============================================
export const FONTS = {
  body: '18px "DM Sans"',
  display: '500 32px "Editorial New"',
  caption: '14px "DM Sans"',
  title: '700 24px "Playfair Display", Georgia, serif',
  excerpt: '400 18px "DM Sans", system-ui, sans-serif',
  quote: 'italic 500 32px "Editorial New", "Playfair Display", Georgia, serif',
} as const

// ============================================
// LINE HEIGHTS — Consistent line heights
// ============================================
export const LINE_HEIGHTS = {
  body: 30,
  display: 40,
  caption: 20,
  title: 30,
  excerpt: 28,
  quote: 44,
} as const

// ============================================
// DEBOUNCE — Shared debounce utility
// ============================================
const RESIZE_DEBOUNCE_MS = 150

export function createDebouncedCallback<T extends (...args: unknown[]) => void>(
  callback: T,
  delay: number = RESIZE_DEBOUNCE_MS
): T {
  let timeoutId: ReturnType<typeof setTimeout> | null = null
  
  return ((...args: Parameters<T>) => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId)
    }
    timeoutId = setTimeout(() => {
      callback(...args)
      timeoutId = null
    }, delay)
  }) as T
}

// ============================================
// CACHE LAYER
// ============================================
// Cache layer untuk referensi per komponen (selain internal cache Pretext)
const componentCache = new Map<string, PreparedText>()

/**
 * Get prepared text dengan caching.
 * Menggunakan kombinasi font + text sebagai cache key.
 */
export function getPrepared(text: string, font: string): PreparedText {
  const key = `${font}::${text}`
  const cached = componentCache.get(key)
  
  if (cached !== undefined) {
    return cached
  }
  
  const prepared = prepare(text, font)
  componentCache.set(key, prepared)
  return prepared
}

/**
 * Clear semua cache (internal Pretext + component cache)
 */
export function clearAllCache(): void {
  clearCache()
  componentCache.clear()
}

/**
 * Get current cache size untuk debugging
 */
export function getCacheSize(): number {
  return componentCache.size
}

// Cleanup saat navigasi (Astro View Transitions)
if (typeof document !== 'undefined') {
  document.addEventListener('astro:before-swap', () => {
    clearAllCache()
  })
}

// Re-export fungsi dari @chenglou/pretext untuk kemudahan import
export {
  prepare,
  prepareWithSegments,
  layout,
  layoutNextLine,
  walkLineRanges,
  clearCache,
  setLocale,
}

// Re-export types
export type {
  PreparedText,
  PreparedTextWithSegments,
  LayoutResult,
  LayoutLineRange,
  LayoutCursor,
  LayoutLine,
}
