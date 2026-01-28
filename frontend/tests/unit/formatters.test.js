import { describe, expect, it } from 'vitest'
import { formatCurrency, formatDateTime, formatNumber, formatPercent } from '../../src/utils/formatters'

describe('formatters', () => {
  it('formatCurrency returns placeholder for non-numbers', () => {
    expect(formatCurrency('nope')).toBe('—')
  })

  it('formatPercent includes sign for positive and 2 decimals', () => {
    expect(formatPercent(1.234)).toBe('+1.23%')
    expect(formatPercent(-1.234)).toBe('-1.23%')
  })

  it('formatNumber formats integers', () => {
    expect(formatNumber(1000)).toContain('1')
  })

  it('formatDateTime returns placeholder for invalid', () => {
    expect(formatDateTime('bad-date')).toBe('—')
  })
})
