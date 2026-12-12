
/**
 * NEXUS AI - Class Name Utility
 *
 * Combines conditional CSS classes and resolves
 * conflicting Tailwind CSS utilities.
 *
 * Developed by Niranjan Babu.
 */

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
