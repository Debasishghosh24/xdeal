import {
  CandlestickSeries,
  createChart,
  HistogramSeries,
  LineSeries,
  type IChartApi,
  type ISeriesApi,
  type LogicalRange,
} from 'lightweight-charts'
import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { CHART_THEME_OPTIONS } from '../config/chartConfig'
import type {
  CandleData,
  ChartType,
  IndicatorKey,
  OhlcSnapshot,
} from '../types/market'
import {
  calculateEMA,
  calculateMACD,
  calculateRSI,
  calculateSMA,
} from '../utils/indicators'

export interface ChartHandle {
  fitContent: () => void
  resetView: () => void
  scrollToLatest: () => void
}

interface LightweightChartCanvasProps {
  candles: CandleData[]
  chartType: ChartType
  activeIndicators: IndicatorKey[]
  onHoverOhlc: (snapshot: OhlcSnapshot | null) => void
  onLoadOlder: () => void
  heightClassName?: string
}

export const LightweightChartCanvas = forwardRef<ChartHandle, LightweightChartCanvasProps>(
  function LightweightChartCanvas(
    {
      candles,
      chartType,
      activeIndicators,
      onHoverOhlc,
      onLoadOlder,
      heightClassName = 'h-[360px] sm:h-[440px] lg:h-[500px]',
    },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement>(null)
    const chartRef = useRef<IChartApi | null>(null)
    const mainSeriesRef = useRef<ISeriesApi<'Candlestick' | 'Line'> | null>(null)
    const volumeSeriesRef = useRef<ISeriesApi<'Histogram'> | null>(null)
    const smaSeriesRef = useRef<ISeriesApi<'Line'> | null>(null)
    const emaSeriesRef = useRef<ISeriesApi<'Line'> | null>(null)
    const rsiSeriesRef = useRef<ISeriesApi<'Line'> | null>(null)
    const macdHistRef = useRef<ISeriesApi<'Histogram'> | null>(null)
    const macdLineRef = useRef<ISeriesApi<'Line'> | null>(null)
    const macdSignalRef = useRef<ISeriesApi<'Line'> | null>(null)

    const candlesRef = useRef<CandleData[]>(candles)
    const onLoadOlderRef = useRef(onLoadOlder)
    const onHoverOhlcRef = useRef(onHoverOhlc)

    useEffect(() => {
      candlesRef.current = candles
      onLoadOlderRef.current = onLoadOlder
      onHoverOhlcRef.current = onHoverOhlc
    }, [candles, onLoadOlder, onHoverOhlc])

    useImperativeHandle(ref, () => ({
      fitContent: () => {
        chartRef.current?.timeScale().fitContent()
      },
      resetView: () => {
        chartRef.current?.timeScale().resetTimeScale()
        chartRef.current?.priceScale('right').applyOptions({ autoScale: true })
        chartRef.current?.timeScale().fitContent()
      },
      scrollToLatest: () => {
        chartRef.current?.timeScale().scrollToRealTime()
      },
    }))

    const indicatorKey = activeIndicators.slice().sort().join(',')

    const syncAllSeries = (data: CandleData[], type: ChartType) => {
      const mainSeries = mainSeriesRef.current
      const volSeries = volumeSeriesRef.current
      if (!mainSeries || !volSeries || data.length === 0) return

      if (type === 'candlestick') {
        (mainSeries as ISeriesApi<'Candlestick'>).setData(
          data.map((c) => ({
            time: c.time,
            open: c.open,
            high: c.high,
            low: c.low,
            close: c.close,
          }))
        )
      } else {
        (mainSeries as ISeriesApi<'Line'>).setData(
          data.map((c) => ({ time: c.time, value: c.close }))
        )
      }

      volSeries.setData(
        data.map((c) => ({
          time: c.time,
          value: c.volume,
          color:
            c.close >= c.open
              ? 'rgba(168, 245, 218, 0.28)'
              : 'rgba(244, 114, 182, 0.26)',
        }))
      )

      if (smaSeriesRef.current) {
        smaSeriesRef.current.setData(calculateSMA(data, 20))
      }
      if (emaSeriesRef.current) {
        emaSeriesRef.current.setData(calculateEMA(data, 20))
      }
      if (rsiSeriesRef.current) {
        rsiSeriesRef.current.setData(calculateRSI(data, 14))
      }
      if (macdHistRef.current && macdLineRef.current && macdSignalRef.current) {
        const macdData = calculateMACD(data, 12, 26, 9)
        macdHistRef.current.setData(
          macdData.map((m) => ({
            time: m.time,
            value: m.histogram,
            color:
              m.histogram >= 0
                ? 'rgba(168, 245, 218, 0.5)'
                : 'rgba(244, 114, 182, 0.5)',
          }))
        )
        macdLineRef.current.setData(macdData.map((m) => ({ time: m.time, value: m.macd })))
        macdSignalRef.current.setData(macdData.map((m) => ({ time: m.time, value: m.signal })))
      }
    }

    useEffect(() => {
      const el = containerRef.current
      if (!el) return

      const chart = createChart(el, {
        ...CHART_THEME_OPTIONS,
        width: el.clientWidth,
        height: el.clientHeight,
      })
      chartRef.current = chart

      const mainSeries =
        chartType === 'candlestick'
          ? chart.addSeries(CandlestickSeries, {
              upColor: '#A8F5DA',
              downColor: '#F472B6',
              borderUpColor: '#A8F5DA',
              borderDownColor: '#F472B6',
              wickUpColor: '#A8F5DA',
              wickDownColor: '#F472B6',
              priceLineVisible: true,
              lastValueVisible: true,
            })
          : chart.addSeries(LineSeries, {
              color: '#B98CFF',
              lineWidth: 2,
              priceLineVisible: true,
              lastValueVisible: true,
            })
      mainSeriesRef.current = mainSeries

      const volSeries = chart.addSeries(HistogramSeries, {
        priceFormat: { type: 'volume' },
        priceScaleId: 'volume',
      })
      chart.priceScale('volume').applyOptions({
        scaleMargins: { top: 0.82, bottom: 0 },
      })
      volumeSeriesRef.current = volSeries

      smaSeriesRef.current = activeIndicators.includes('sma')
        ? chart.addSeries(LineSeries, {
            color: '#D8C4FF',
            lineWidth: 2,
            priceLineVisible: false,
            lastValueVisible: false,
          })
        : null

      emaSeriesRef.current = activeIndicators.includes('ema')
        ? chart.addSeries(LineSeries, {
            color: '#A8F5DA',
            lineWidth: 2,
            priceLineVisible: false,
            lastValueVisible: false,
          })
        : null

      let nextPane = 1
      rsiSeriesRef.current = activeIndicators.includes('rsi')
        ? chart.addSeries(
            LineSeries,
            {
              color: '#F59E0B',
              lineWidth: 2,
              priceLineVisible: false,
            },
            nextPane++
          )
        : null

      const macdPane = nextPane
      macdHistRef.current = activeIndicators.includes('macd')
        ? chart.addSeries(
            HistogramSeries,
            {
              priceLineVisible: false,
              lastValueVisible: false,
            },
            macdPane
          )
        : null
      macdLineRef.current = activeIndicators.includes('macd')
        ? chart.addSeries(
            LineSeries,
            {
              color: '#60A5FA',
              lineWidth: 2,
              priceLineVisible: false,
              lastValueVisible: false,
            },
            macdPane
          )
        : null
      macdSignalRef.current = activeIndicators.includes('macd')
        ? chart.addSeries(
            LineSeries,
            {
              color: '#F472B6',
              lineWidth: 1,
              priceLineVisible: false,
              lastValueVisible: false,
            },
            macdPane
          )
        : null

      syncAllSeries(candlesRef.current, chartType)
      chart.timeScale().fitContent()

      chart.subscribeCrosshairMove((param) => {
        if (!param.time) {
          onHoverOhlcRef.current(null)
          return
        }
        const match = candlesRef.current.find((c) => c.time === param.time)
        if (!match) {
          onHoverOhlcRef.current(null)
          return
        }
        const changePercent =
          match.open !== 0 ? ((match.close - match.open) / match.open) * 100 : 0
        onHoverOhlcRef.current({
          open: match.open,
          high: match.high,
          low: match.low,
          close: match.close,
          volume: match.volume,
          changePercent,
          time: Number(match.time),
        })
      })

      chart.timeScale().subscribeVisibleLogicalRangeChange((range: LogicalRange | null) => {
        if (range && range.from < 10) {
          onLoadOlderRef.current()
        }
      })

      const ro = new ResizeObserver((entries) => {
        const entry = entries[0]
        if (!entry) return
        chart.applyOptions({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        })
      })
      ro.observe(el)

      return () => {
        ro.disconnect()
        chart.remove()
        chartRef.current = null
        mainSeriesRef.current = null
        volumeSeriesRef.current = null
        smaSeriesRef.current = null
        emaSeriesRef.current = null
        rsiSeriesRef.current = null
        macdHistRef.current = null
        macdLineRef.current = null
        macdSignalRef.current = null
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [chartType, indicatorKey])

    // Sync all series (including SMA, EMA, RSI, MACD) on live ticks & pair/timeframe changes
    useEffect(() => {
      syncAllSeries(candles, chartType)
    }, [candles, chartType])

    return (
      <div
        ref={containerRef}
        data-lenis-prevent
        className={`relative w-full select-none ${heightClassName}`}
      />
    )
  }
)
