import { useState } from 'react'
import {
  Store, Target, User, Bell, Shield, Save,
} from 'lucide-react'
import { cn } from '../lib/utils'

const tabs = [
  { id: 'store', label: 'Toko', icon: Store },
  { id: 'kpi', label: 'Target KPI', icon: Target },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifikasi', icon: Bell },
  { id: 'security', label: 'Keamanan', icon: Shield },
]

export default function Settings() {
  const [activeTab, setActiveTab] = useState('store')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display text-slate-900 dark:text-white">Pengaturan</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Kelola toko, target, dan preferensi akun
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar tabs */}
        <div className="card !p-2">
          <nav className="space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                  activeTab === tab.id
                    ? 'bg-primary-soft dark:bg-primary-dark-soft text-primary dark:text-primary-dark'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-6">
          {activeTab === 'store' && (
            <div className="card">
              <h3 className="text-heading-md text-slate-900 dark:text-white mb-1">Informasi Toko</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Kelola data toko Anda</p>

              <div className="space-y-4 max-w-lg">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Nama Toko</label>
                  <input type="text" className="input" defaultValue="Toko Kita" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Alamat</label>
                  <textarea className="input min-h-[80px]" defaultValue="Jl. Contoh No. 123, Jakarta" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Telepon</label>
                    <input type="tel" className="input" defaultValue="0812-3456-7890" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Email</label>
                    <input type="email" className="input" defaultValue="toko@example.com" />
                  </div>
                </div>
              </div>

              <button onClick={handleSave} className="btn-primary mt-6">
                <Save className="h-4 w-4" />
                {saved ? 'Tersimpan!' : 'Simpan'}
              </button>
            </div>
          )}

          {activeTab === 'kpi' && (
            <div className="card">
              <h3 className="text-heading-md text-slate-900 dark:text-white mb-1">Target KPI</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Atur target penjualan periodik</p>

              <div className="space-y-4 max-w-lg">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Target Omzet Bulanan (Rp)</label>
                  <input type="number" className="input" defaultValue="150000000" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Target Order Bulanan</label>
                  <input type="number" className="input" defaultValue="250" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Target AOV (Rp)</label>
                  <input type="number" className="input" defaultValue="750000" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Target Growth (%)</label>
                  <input type="number" className="input" defaultValue="20" />
                </div>
              </div>

              <button onClick={handleSave} className="btn-primary mt-6">
                <Save className="h-4 w-4" />
                {saved ? 'Tersimpan!' : 'Simpan Target'}
              </button>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="card">
              <h3 className="text-heading-md text-slate-900 dark:text-white mb-1">Profile Admin</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Informasi akun Anda</p>

              <div className="space-y-4 max-w-lg">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Nama Lengkap</label>
                  <input type="text" className="input" defaultValue="Admin" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Email</label>
                  <input type="email" className="input" defaultValue="admin@tokoku.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Role</label>
                  <input type="text" className="input" defaultValue="Admin" disabled />
                </div>
              </div>

              <button onClick={handleSave} className="btn-primary mt-6">
                <Save className="h-4 w-4" />
                {saved ? 'Tersimpan!' : 'Simpan'}
              </button>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h3 className="text-heading-md text-slate-900 dark:text-white mb-1">Notifikasi</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Atur notifikasi yang ingin Anda terima</p>

              <div className="space-y-4 max-w-lg">
                {[
                  { label: 'Stok menipis', desc: 'Dapatkan notifikasi saat stok produk ≤ 10' },
                  { label: 'Target KPI', desc: 'Pengingat progress target bulanan' },
                  { label: 'Omzet harian', desc: 'Rekap omzet setiap akhir hari' },
                  { label: 'Produk baru', desc: 'Notifikasi saat produk baru ditambahkan' },
                ].map((item) => (
                  <label key={item.label} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">{item.label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
                    </div>
                    <div className="relative">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="peer sr-only"
                      />
                      <div className="h-6 w-11 rounded-full bg-slate-300 dark:bg-slate-600 peer-checked:bg-primary after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition-all peer-checked:after:translate-x-5 cursor-pointer" />
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="card">
              <h3 className="text-heading-md text-slate-900 dark:text-white mb-1">Keamanan</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Pengaturan keamanan akun</p>

              <div className="space-y-4 max-w-lg">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Password Saat Ini</label>
                  <input type="password" className="input" placeholder="********" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Password Baru</label>
                  <input type="password" className="input" placeholder="Min. 8 karakter" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1.5">Konfirmasi Password Baru</label>
                  <input type="password" className="input" placeholder="Ketik ulang password" />
                </div>
              </div>

              <button onClick={handleSave} className="btn-primary mt-6">
                <Save className="h-4 w-4" />
                {saved ? 'Tersimpan!' : 'Perbarui Password'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
