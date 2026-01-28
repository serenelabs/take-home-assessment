import { unwrapPayload } from './apiPayload'

export function normalizeDashboard(raw) {
  const data = unwrapPayload(raw) || {}

  return {
    topGainers: Array.isArray(data.topGainers) ? data.topGainers : [],
    topLosers: Array.isArray(data.topLosers) ? data.topLosers : [],
    recentNews: Array.isArray(data.recentNews) ? data.recentNews : [],
    activeAlerts: Array.isArray(data.activeAlerts) ? data.activeAlerts : [],
  }
}

export function normalizePortfolio(raw) {
  const data = unwrapPayload(raw) || {}

  return {
    totalValue: Number(data.totalValue) || 0,
    totalChange: Number(data.totalChange) || 0,
    totalChangePercent: Number(data.totalChangePercent) || 0,
    assets: Array.isArray(data.assets) ? data.assets : [],
  }
}

export function normalizeAssets(stocksRaw, cryptoRaw) {
  const stocks = unwrapPayload(stocksRaw)
  const crypto = unwrapPayload(cryptoRaw)

  const mappedStocks = (Array.isArray(stocks) ? stocks : []).map((a) => ({
    type: 'stock',
    symbol: a.symbol,
    name: a.name,
    currentPrice: a.currentPrice,
    changePercent: a.changePercent,
    volume: a.volume,
  }))

  const mappedCrypto = (Array.isArray(crypto) ? crypto : []).map((a) => ({
    type: 'crypto',
    symbol: a.symbol,
    name: a.name,
    currentPrice: a.currentPrice,
    changePercent: a.changePercent,
    volume: a.volume,
  }))

  return [...mappedStocks, ...mappedCrypto]
}
