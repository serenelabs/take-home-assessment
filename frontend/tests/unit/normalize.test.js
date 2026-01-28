import { describe, expect, it } from 'vitest'
import { normalizeAssets, normalizeDashboard, normalizePortfolio } from '../../src/utils/normalize'

describe('normalize', () => {
  it('normalizeDashboard returns arrays', () => {
    const out = normalizeDashboard({ data: { topGainers: [{ symbol: 'A' }] } })
    expect(Array.isArray(out.topGainers)).toBe(true)
  })

  it('normalizePortfolio returns numeric totals', () => {
    const out = normalizePortfolio({ data: { totalValue: '10', totalChange: '2', totalChangePercent: '20' } })
    expect(out.totalValue).toBe(10)
    expect(out.totalChange).toBe(2)
    expect(out.totalChangePercent).toBe(20)
  })

  it('normalizeAssets maps stocks + crypto', () => {
    const out = normalizeAssets(
      [{ symbol: 'AAPL', name: 'Apple', currentPrice: 1, changePercent: 2, volume: 3 }],
      [{ symbol: 'BTC', name: 'Bitcoin', currentPrice: 4, changePercent: 5, volume: 6 }]
    )
    expect(out).toHaveLength(2)
    expect(out[0]).toMatchObject({ type: 'stock', symbol: 'AAPL' })
    expect(out[1]).toMatchObject({ type: 'crypto', symbol: 'BTC' })
  })
})
