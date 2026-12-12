
/**
 * NEXUS AI - Application Constants
 *
 * Centralised application metadata.
 *
 * Developed by Niranjan Babu.
 */

export const APP_CONFIG = {
  name: 'NEXUS AI',

  version: '0.1.0',

  description:
    'Multi-Model Autonomous Software Engineering & Data Intelligence Platform',

  developer: 'Niranjan Babu',

  copyright:
    '© 2026 NEXUS AI. All rights reserved.',
} as const

export const API_CONFIG = {
  baseURL: 'http://127.0.0.1:8000/api/v1',

  timeout: 30000,
} as const
