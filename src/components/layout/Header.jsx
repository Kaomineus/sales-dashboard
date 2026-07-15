import { useState, useEffect } from 'react'
import {
  Search,
  Bell,
  Moon,
  Sun,
  ChevronDown,
  CalendarDays,
} from 'lucide-react'
import { cn } from '../../lib/utils'

export default function Header() {
  const [darkMode, setDarkMode] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = () => {
      setShowNotifications(false)
      setShowProfile(false)
    }
    document.addEventListener('click', handler)
    return () => document.removeEventListener('click', handler)
  }, [])

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm px-6">
      {/* Search */}
      <div className="hidden sm:flex flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Cari transaksi, produk..."
          className="input pl-9"
        />
      </div>

      <div className="flex-1 sm:hidden" />

      {/* Date range display */}
      <div className="hidden md:flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-lg px-3 py-2">
        <CalendarDays className="h-4 w-4" />
        <span>30 Hari Terakhir</span>
      </div>

      {/* Notification */}
      <div className="relative">
        <button
          onClick={(e) => { e.stopPropagation(); setShowNotifications(!showNotifications); setShowProfile(false) }}
          className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150"
          aria-label="Notifikasi"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-danger text-[10px] font-medium text-white">
            3
          </span>
        </button>

        {showNotifications && (
          <div className="absolute right-0 top-full mt-2 w-80 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
            onClick={(e) => e.stopPropagation()}>
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Notifikasi</p>
            </div>
            <div className="p-4 space-y-3">
              {[
                { text: 'Stok "Kacamata Hitam Retro" menipis (sisa 3)', time: '1 jam lalu', type: 'warning' },
                { text: 'Omzet hari ini turun 12% dari kemarin', time: '3 jam lalu', type: 'danger' },
                { text: 'Target KPI bulan ini tercapai 85%', time: '5 jam lalu', type: 'success' },
              ].map((notif, i) => (
                <div key={i} className="flex gap-3 text-sm">
                  <div className={cn(
                    'mt-1 h-2 w-2 rounded-full flex-shrink-0',
                    notif.type === 'warning' && 'bg-warning',
                    notif.type === 'danger' && 'bg-danger',
                    notif.type === 'success' && 'bg-success',
                  )} />
                  <div>
                    <p className="text-slate-700 dark:text-slate-200">{notif.text}</p>
                    <p className="text-xs text-slate-400 mt-0.5">{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Dark mode toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150"
        aria-label={darkMode ? 'Mode terang' : 'Mode gelap'}
      >
        {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </button>

      {/* Profile */}
      <div className="relative">
        <button
          onClick={(e) => { e.stopPropagation(); setShowProfile(!showProfile); setShowNotifications(false) }}
          className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-sm font-medium">
            A
          </div>
          <ChevronDown className="h-4 w-4 text-slate-400 hidden sm:block" />
        </button>

        {showProfile && (
          <div className="absolute right-0 top-full mt-2 w-56 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden"
            onClick={(e) => e.stopPropagation()}>
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-700">
              <p className="text-sm font-medium text-slate-900 dark:text-white">Admin</p>
              <p className="text-xs text-slate-400">admin@tokoku.com</p>
            </div>
            <div className="py-1">
              <button className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">Profile</button>
              <button className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700">Pengaturan Toko</button>
              <button className="w-full px-4 py-2 text-left text-sm text-danger hover:bg-danger-soft dark:hover:bg-danger-dark-soft">Keluar</button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
