'use client';

import { useState } from 'react';
import { BuildingStorefrontIcon, CogIcon, UserIcon, BellIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const [storeSettings, setStoreSettings] = useState({
    storeName: 'Beta Mart',
    address: 'Jl. Contoh No. 123, Jakarta',
    phone: '(021) 1234-5678',
    email: 'info@betamart.com',
    taxRate: 10,
  });

  const [userSettings, setUserSettings] = useState({
    username: 'Kasir Beta Mart',
    role: 'Administrator',
    email: 'kasir@betamart.com',
  });

  const [systemSettings, setSystemSettings] = useState({
    lowStockAlert: 10,
    autoBackup: true,
    receiptFooter: 'Terima kasih atas kunjungan Anda!',
    currency: 'IDR',
  });

  const handleSaveStoreSettings = () => {
    // Simulate saving
    toast.success('Pengaturan toko berhasil disimpan!');
  };

  const handleSaveUserSettings = () => {
    // Simulate saving
    toast.success('Pengaturan pengguna berhasil disimpan!');
  };

  const handleSaveSystemSettings = () => {
    // Simulate saving
    toast.success('Pengaturan sistem berhasil disimpan!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Pengaturan</h1>
        <p className="mt-2 text-gray-600">Kelola pengaturan toko dan sistem</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Store Settings */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <div className="flex items-center">
              <BuildingStorefrontIcon className="w-5 h-5 text-gray-400 mr-2" />
              <h2 className="text-lg font-medium text-gray-900">Pengaturan Toko</h2>
            </div>
          </div>
          
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nama Toko
              </label>
              <input
                type="text"
                value={storeSettings.storeName}
                onChange={(e) => setStoreSettings({...storeSettings, storeName: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Alamat
              </label>
              <textarea
                value={storeSettings.address}
                onChange={(e) => setStoreSettings({...storeSettings, address: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Telepon
              </label>
              <input
                type="text"
                value={storeSettings.phone}
                onChange={(e) => setStoreSettings({...storeSettings, phone: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={storeSettings.email}
                onChange={(e) => setStoreSettings({...storeSettings, email: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Pajak (%)
              </label>
              <input
                type="number"
                min="0"
                max="100"
                value={storeSettings.taxRate}
                onChange={(e) => setStoreSettings({...storeSettings, taxRate: parseInt(e.target.value) || 0})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <button
              onClick={handleSaveStoreSettings}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
            >
              Simpan Pengaturan Toko
            </button>
          </div>
        </div>

        {/* User Settings */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="px-6 py-4 border-b">
            <div className="flex items-center">
              <UserIcon className="w-5 h-5 text-gray-400 mr-2" />
              <h2 className="text-lg font-medium text-gray-900">Pengaturan Pengguna</h2>
            </div>
          </div>
          
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nama Pengguna
              </label>
              <input
                type="text"
                value={userSettings.username}
                onChange={(e) => setUserSettings({...userSettings, username: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Role
              </label>
              <select
                value={userSettings.role}
                onChange={(e) => setUserSettings({...userSettings, role: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Administrator">Administrator</option>
                <option value="Kasir">Kasir</option>
                <option value="Manager">Manager</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={userSettings.email}
                onChange={(e) => setUserSettings({...userSettings, email: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <button
              onClick={handleSaveUserSettings}
              className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors"
            >
              Simpan Pengaturan Pengguna
            </button>
          </div>
        </div>

        {/* System Settings */}
        <div className="bg-white rounded-lg shadow-sm border lg:col-span-2">
          <div className="px-6 py-4 border-b">
            <div className="flex items-center">
              <CogIcon className="w-5 h-5 text-gray-400 mr-2" />
              <h2 className="text-lg font-medium text-gray-900">Pengaturan Sistem</h2>
            </div>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Alert Stock Rendah
                </label>
                <input
                  type="number"
                  min="1"
                  value={systemSettings.lowStockAlert}
                  onChange={(e) => setSystemSettings({...systemSettings, lowStockAlert: parseInt(e.target.value) || 1})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-sm text-gray-500 mt-1">
                  Notifikasi ketika stock kurang dari jumlah ini
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mata Uang
                </label>
                <select
                  value={systemSettings.currency}
                  onChange={(e) => setSystemSettings({...systemSettings, currency: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="IDR">IDR - Rupiah</option>
                  <option value="USD">USD - Dollar</option>
                  <option value="EUR">EUR - Euro</option>
                </select>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Footer Struk
                </label>
                <textarea
                  value={systemSettings.receiptFooter}
                  onChange={(e) => setSystemSettings({...systemSettings, receiptFooter: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={2}
                  placeholder="Pesan yang akan ditampilkan di bagian bawah struk"
                />
              </div>
              
              <div className="md:col-span-2">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="autoBackup"
                    checked={systemSettings.autoBackup}
                    onChange={(e) => setSystemSettings({...systemSettings, autoBackup: e.target.checked})}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label htmlFor="autoBackup" className="ml-2 block text-sm text-gray-900">
                    Aktifkan backup otomatis
                  </label>
                </div>
                <p className="text-sm text-gray-500 mt-1 ml-6">
                  Data akan dibackup secara otomatis setiap hari
                </p>
              </div>
            </div>
            
            <div className="mt-6">
              <button
                onClick={handleSaveSystemSettings}
                className="bg-purple-600 text-white py-2 px-6 rounded-md hover:bg-purple-700 transition-colors"
              >
                Simpan Pengaturan Sistem
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}