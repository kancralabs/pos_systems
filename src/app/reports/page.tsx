'use client';

import { useState } from 'react';
import { salesStats } from '@/data/dummy';
import { 
  CurrencyDollarIcon,
  ShoppingCartIcon,
  UsersIcon,
  ArrowTrendingUpIcon,
  CalendarDaysIcon
} from '@heroicons/react/24/outline';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const periods = [
    { value: '7d', label: '7 Hari' },
    { value: '30d', label: '30 Hari' },
    { value: '90d', label: '90 Hari' },
    { value: '1y', label: '1 Tahun' },
  ];

  const stats = [
    {
      name: 'Total Penjualan',
      value: formatPrice(salesStats.totalSales),
      change: '+12.5%',
      changeType: 'positive',
      icon: CurrencyDollarIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      name: 'Total Order',
      value: salesStats.totalOrders.toString(),
      change: '+8.2%',
      changeType: 'positive',
      icon: ShoppingCartIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      name: 'Rata-rata per Order',
      value: formatPrice(Math.round(salesStats.totalSales / salesStats.totalOrders)),
      change: '+3.8%',
      changeType: 'positive',
      icon: UsersIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      name: 'Penjualan Hari Ini',
      value: formatPrice(salesStats.todaySales),
      change: '+15.3%',
      changeType: 'positive',
      icon: ArrowTrendingUpIcon,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ];

  // Data for category distribution
  const categoryData = [
    { name: 'Makanan', value: 35, color: '#3b82f6' },
    { name: 'Minuman', value: 40, color: '#10b981' },
    { name: 'Bahan Pokok', value: 20, color: '#f59e0b' },
    { name: 'Perawatan', value: 5, color: '#ef4444' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Laporan Penjualan</h1>
            <p className="mt-2 text-gray-600">Analisis dan statistik penjualan Beta Mart</p>
          </div>
          
          {/* Period Selector */}
          <div className="mt-4 sm:mt-0">
            <div className="flex items-center space-x-2">
              <CalendarDaysIcon className="w-5 h-5 text-gray-400" />
              <select
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {periods.map((period) => (
                  <option key={period.value} value={period.value}>
                    {period.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="ml-4 flex-1">
                <h3 className="text-sm font-medium text-gray-500">{stat.name}</h3>
                <div className="flex items-baseline">
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                  <p className={`ml-2 text-sm font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Daily Sales Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Tren Penjualan Harian</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={salesStats.dailySales}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(value) => new Date(value).toLocaleDateString('id-ID', { 
                    day: '2-digit', 
                    month: '2-digit' 
                  })}
                />
                <YAxis tickFormatter={(value) => `${value / 1000}k`} />
                <Tooltip 
                  formatter={(value: number) => [formatPrice(value), 'Penjualan']}
                  labelFormatter={(label) => new Date(label).toLocaleDateString('id-ID', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                />
                <Line 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', strokeWidth: 2, r: 6 }}
                  activeDot={{ r: 8, stroke: '#3b82f6', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Distribution */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Distribusi Penjualan per Kategori</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => [`${value}%`, 'Persentase']} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {categoryData.map((category) => (
              <div key={category.name} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: category.color }}
                />
                <span className="text-sm text-gray-600">{category.name}</span>
                <span className="text-sm font-medium text-gray-900">{category.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Top Products Table */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Products Chart */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Produk Terlaris</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesStats.topProducts} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis 
                  type="category" 
                  dataKey="product.name" 
                  width={100}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip formatter={(value: number) => [value, 'Terjual']} />
                <Bar dataKey="sold" fill="#10b981" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Summary */}
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Ringkasan Performa</h3>
          <div className="space-y-6">
            {/* Best Performing Day */}
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Hari Terbaik</h4>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-900">
                  {new Date(salesStats.dailySales[5].date).toLocaleDateString('id-ID', {
                    weekday: 'long',
                    day: '2-digit',
                    month: 'long'
                  })}
                </span>
                <span className="text-sm font-medium text-green-600">
                  {formatPrice(salesStats.dailySales[5].sales)}
                </span>
              </div>
            </div>

            {/* Top Product */}
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Produk Terlaris</h4>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-900">
                  {salesStats.topProducts[0].product.name}
                </span>
                <span className="text-sm font-medium text-blue-600">
                  {salesStats.topProducts[0].sold} terjual
                </span>
              </div>
            </div>

            {/* Growth Rate */}
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Tingkat Pertumbuhan</h4>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-900">Minggu ini</span>
                <span className="text-sm font-medium text-green-600">+12.5%</span>
              </div>
            </div>

            {/* Average Order Value */}
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Rata-rata Nilai Order</h4>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-900">Per transaksi</span>
                <span className="text-sm font-medium text-purple-600">
                  {formatPrice(Math.round(salesStats.totalSales / salesStats.totalOrders))}
                </span>
              </div>
            </div>

            {/* Today's Progress */}
            <div>
              <h4 className="text-sm font-medium text-gray-500 mb-2">Progress Hari Ini</h4>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full" 
                  style={{ width: '65%' }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-500">Target: 250k</span>
                <span className="text-xs text-gray-900">65%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}