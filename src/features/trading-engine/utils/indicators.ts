import type { UTCTimestamp } from 'lightweight-charts'
import type { CandleData } from '../types/market'

export interface LinePoint {
  time: UTCTimestamp
  value: number
}

export interface MacdPoint {
  time: UTCTimestamp
  macd: number
  signal: number
  histogram: number
}

export function calculateSMA(candles: CandleData[], period = 20): LinePoint[] {
  const result: LinePoint[] = []
  if (candles.length < period) return result

  let sum = 0
  for (let i = 0; i < candles.length; i++) {
    sum += candles[i].close
    if (i >= period) {
      sum -= candles[i - period].close
    }
    if (i >= period - 1) {
      result.push({
        time: candles[i].time,
        value: Number((sum / period).toFixed(4)),
      })
    }
  }
  return result
}

export function calculateEMA(candles: CandleData[], period = 20): LinePoint[] {
  const values = candles.map((c) => c.close)
  const emaValues = computeEmaArray(values, period)
  const result: LinePoint[] = []
  for (let i = 0; i < candles.length; i++) {
    if (emaValues[i] !== null) {
      result.push({
        time: candles[i].time,
        value: Number((emaValues[i] as number).toFixed(4)),
      })
    }
  }
  return result
}

function computeEmaArray(values: number[], period: number): (number | null)[] {
  const result: (number | null)[] = new Array(values.length).fill(null)
  if (values.length < period) return result

  let sum = 0
  for (let i = 0; i < period; i++) sum += values[i]
  let prev = sum / period
  result[period - 1] = prev

  const k = 2 / (period + 1)
  for (let i = period; i < values.length; i++) {
    prev = values[i] * k + prev * (1 - k)
    result[i] = prev
  }
  return result
}

export function calculateRSI(candles: CandleData[], period = 14): LinePoint[] {
  const result: LinePoint[] = []
  if (candles.length <= period) return result

  let avgGain = 0
  let avgLoss = 0

  for (let i = 1; i <= period; i++) {
    const diff = candles[i].close - candles[i - 1].close
    if (diff >= 0) avgGain += diff
    else avgLoss += Math.abs(diff)
  }

  avgGain /= period
  avgLoss /= period

  const firstRs = avgLoss === 0 ? 100 : avgGain / avgLoss
  const firstRsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + firstRs)
  result.push({ time: candles[period].time, value: Number(firstRsi.toFixed(2)) })

  for (let i = period + 1; i < candles.length; i++) {
    const diff = candles[i].close - candles[i - 1].close
    const gain = diff > 0 ? diff : 0
    const loss = diff < 0 ? Math.abs(diff) : 0
    avgGain = (avgGain * (period - 1) + gain) / period
    avgLoss = (avgLoss * (period - 1) + loss) / period
    const rs = avgLoss === 0 ? 100 : avgGain / avgLoss
    const rsi = avgLoss === 0 ? 100 : 100 - 100 / (1 + rs)
    result.push({ time: candles[i].time, value: Number(rsi.toFixed(2)) })
  }

  return result
}

export function calculateMACD(
  candles: CandleData[],
  fast = 12,
  slow = 26,
  signalPeriod = 9
): MacdPoint[] {
  const closes = candles.map((c) => c.close)
  const fastEma = computeEmaArray(closes, fast)
  const slowEma = computeEmaArray(closes, slow)

  const macdLine: number[] = []
  const macdIndices: number[] = []

  for (let i = 0; i < candles.length; i++) {
    if (fastEma[i] !== null && slowEma[i] !== null) {
      macdLine.push((fastEma[i] as number) - (slowEma[i] as number))
      macdIndices.push(i)
    }
  }

  const signalEma = computeEmaArray(macdLine, signalPeriod)
  const result: MacdPoint[] = []

  for (let j = 0; j < macdLine.length; j++) {
    if (signalEma[j] !== null) {
      const idx = macdIndices[j]
      const macdVal = macdLine[j]
      const sigVal = signalEma[j] as number
      result.push({
        time: candles[idx].time,
        macd: Number(macdVal.toFixed(4)),
        signal: Number(sigVal.toFixed(4)),
        histogram: Number((macdVal - sigVal).toFixed(4)),
      })
    }
  }

  return result
}
