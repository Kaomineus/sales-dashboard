import { useState } from 'react'
import {
  FileText, FileSpreadsheet, Download, CalendarDays,
  ArrowRight, Check,
} from 'lucide-react'
import { cn } from '../lib/utils'

const reportTypes = [
  {
    id: 'sales',
    label: 'Laporan Penjualan',
    description: 'Omzet, jumlah order, AOV per periode',
    icon: FileText,
    color: 'text-primary',
    bgColor: 'bg-primary-soft',
  },
  {
    id: 'products',
    label: 'Laporan Produk',
    description: 'Performa per produk, stok, peringkat',
    icon: FileSpreadsheet,
    color: 'text-success',
    bgColor: 'bg-success-soft',
  },
  {
    id: 'kpi',
    label: 'Laporan KPI',
    description: 'Target vs realisasi, capaian periodik',
    icon: FileText,
    color: 'text-warning',
    bgColor: 'bg-warning-soft',
  },
  {
    id: 'tax',
    label: 'Laporan Pajak',
    description: 'Rekap omzet untuk keperluan perpajakan',
    icon: FileSpreadsheet,
    color: 'text-violet-600',
    bgColor: 'bg-violet-100',
  },
]

const formatOptions = ['PDF', 'Excel', 'CSV']

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState('sales')
  const [selectedFormat, setSelectedFormat] = useState('PDF')
  const [startDate, setStartDate] = useState(() => {
    const d = new Date()
    d.setDate(1)
    return d.toISOString().split('T')[0]
  })
  const [endDate, setEndDate] = useState(() => new Date().toISOString().split('T')[0])
  const [exported, setExported] = useState(false)

  const handleExport = () => {
    setExported(true)
    setTimeout(() => setExported(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-slate-900 dark:text-white">Laporan</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Export laporan penjualan dalam berbagai format
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Type Selection */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h3 className="text-heading-md text-slate-900 dark:text-white mb-4">Jenis Laporan</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {reportTypes.map((report) => (
                <button
                  key={report.id}
                  onClick={() => setSelectedReport(report.id)}
                  className={cn(
                    'flex items-start gap-3 p-4 rounded-xl border-2 transition-all duration-150 text-left',
                    selectedReport === report.id
                      ? 'border-primary dark:border-primary-dark bg-primary-soft dark:bg-primary-dark-soft'
                      : 'border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600'
                  )}
                >
                  <div className={cn('rounded-lg p-2.5', report.bgColor)}>
                    <report.icon className={cn('h-5 w-5', report.color)} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{report.label}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{report.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Date Range */}
          <div className="card">
            <h3 className="text-heading-md text-slate-900 dark:text-white mb-4">Periode Laporan</h3>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Dari</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="input"
                />
              </div>
              <ArrowRight className="h-4 w-4 text-slate-300 mt-6" />
              <div className="flex-1">
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">Sampai</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="input"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Export Panel */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-heading-md text-slate-900 dark:text-white mb-4">Format Export</h3>
            <div className="space-y-2">
              {formatOptions.map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setSelectedFormat(fmt)}
                  className={cn(
                    'w-full flex items-center justify-between px-4 py-3 rounded-xl border transition-all duration-150',
                    selectedFormat === fmt
                      ? 'border-primary dark:border-primary-dark bg-primary-soft dark:bg-primary-dark-soft'
                      : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold',
                      fmt === 'PDF' ? 'bg-danger-soft text-danger' :
                      fmt === 'Excel' ? 'bg-success-soft text-success' :
                      'bg-primary-soft text-primary'
                    )}>
                      {fmt === 'PDF' ? 'PDF' : fmt === 'Excel' ? 'XLS' : 'CSV'}
                    </div>
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{fmt}</span>
                  </div>
                  {selectedFormat === fmt && (
                    <Check className="h-4 w-4 text-primary" />
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={handleExport}
              className={cn(
                'btn w-full mt-6',
                exported ? 'bg-success text-white' : 'btn-primary'
              )}
            >
              {exported ? (
                <>
                  <Check className="h-4 w-4" />
                  Berhasil!
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Export {selectedFormat}
                </>
              )}
            </button>
          </div>

          {/* Quick Periods */}
          <div className="card">
            <h3 className="text-heading-md text-slate-900 dark:text-white mb-3">Periode Cepat</h3>
            <div className="space-y-1">
              {[
                { label: 'Bulan Ini', days: 0 },
                { label: 'Bulan Lalu', days: -1 },
                { label: '3 Bulan Terakhir', days: -3 },
                { label: 'Tahun Ini', days: 0, yearly: true },
              ].map((period) => (
                <button
                  key={period.label}
                  className="w-full text-left px-3 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors duration-150"
                >
                  {period.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
