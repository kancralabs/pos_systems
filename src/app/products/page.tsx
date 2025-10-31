'use client';

import { useState } from 'react';
import { products as initialProducts, stockAdjustments as initialAdjustments } from '@/data/dummy';
import { Product, StockAdjustment } from '@/types';
import { PencilIcon, PlusIcon, MinusIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [stockAdjustments, setStockAdjustments] = useState<StockAdjustment[]>(initialAdjustments);
  const [showStockModal, setShowStockModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [newStock, setNewStock] = useState(0);
  const [adjustmentReason, setAdjustmentReason] = useState('');

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const openStockModal = (product: Product) => {
    setSelectedProduct(product);
    setNewStock(product.stock);
    setAdjustmentReason('');
    setShowStockModal(true);
  };

  const handleStockUpdate = () => {
    if (!selectedProduct || !adjustmentReason.trim()) {
      toast.error('Alasan penyesuaian stock harus diisi!');
      return;
    }

    const adjustment = newStock - selectedProduct.stock;
    
    // Create stock adjustment record
    const stockAdjustment: StockAdjustment = {
      id: `ADJ-${Date.now()}`,
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      previousStock: selectedProduct.stock,
      newStock: newStock,
      adjustment: adjustment,
      reason: adjustmentReason,
      date: new Date().toISOString(),
    };

    // Update product stock
    setProducts(prevProducts =>
      prevProducts.map(product =>
        product.id === selectedProduct.id
          ? { ...product, stock: newStock }
          : product
      )
    );

    // Add to adjustments history
    setStockAdjustments(prev => [stockAdjustment, ...prev]);

    setShowStockModal(false);
    setSelectedProduct(null);
    toast.success('Stock berhasil diperbarui!');
  };

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { text: 'Habis', class: 'bg-red-100 text-red-700' };
    if (stock <= 10) return { text: 'Rendah', class: 'bg-yellow-100 text-yellow-700' };
    return { text: 'Normal', class: 'bg-green-100 text-green-700' };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Manajemen Produk</h1>
        <p className="mt-2 text-gray-600">Kelola produk dan stock barang</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Products Table */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b">
              <h2 className="text-lg font-medium text-gray-900">Daftar Produk</h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Produk
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Kategori
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Harga
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {products.map((product) => {
                    const stockStatus = getStockStatus(product.stock);
                    return (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <span className="text-blue-600 font-medium text-sm">
                                {product.name.charAt(0)}
                              </span>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">
                                {product.name}
                              </div>
                              <div className="text-sm text-gray-500">
                                {product.barcode}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.category}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {formatPrice(product.price)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {product.stock}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${stockStatus.class}`}>
                            {stockStatus.text}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => openStockModal(product)}
                            className="text-blue-600 hover:text-blue-900 flex items-center space-x-1"
                          >
                            <PencilIcon className="w-4 h-4" />
                            <span>Atur Stock</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Stock Adjustments History */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="px-6 py-4 border-b">
              <h2 className="text-lg font-medium text-gray-900">Riwayat Penyesuaian Stock</h2>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              <div className="p-6">
                {stockAdjustments.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-8">
                    Belum ada riwayat penyesuaian stock
                  </p>
                ) : (
                  <div className="space-y-4">
                    {stockAdjustments.map((adjustment) => (
                      <div key={adjustment.id} className="border-l-4 border-blue-200 pl-4 py-2">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-medium text-gray-900">
                            {adjustment.productName}
                          </h4>
                          <span className={`text-xs font-medium ${
                            adjustment.adjustment > 0 ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {adjustment.adjustment > 0 ? '+' : ''}{adjustment.adjustment}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mb-1">
                          {adjustment.previousStock} → {adjustment.newStock}
                        </p>
                        <p className="text-xs text-gray-600 mb-1">
                          {adjustment.reason}
                        </p>
                        <p className="text-xs text-gray-400">
                          {new Date(adjustment.date).toLocaleDateString('id-ID', {
                            day: '2-digit',
                            month: '2-digit',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stock Adjustment Modal */}
      {showStockModal && selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Atur Stock - {selectedProduct.name}
            </h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stock Saat Ini: {selectedProduct.stock}
                </label>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setNewStock(Math.max(0, newStock - 1))}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                  >
                    <MinusIcon className="w-4 h-4" />
                  </button>
                  
                  <input
                    type="number"
                    min="0"
                    value={newStock}
                    onChange={(e) => setNewStock(Math.max(0, parseInt(e.target.value) || 0))}
                    className="flex-1 text-center border border-gray-300 rounded px-3 py-2"
                  />
                  
                  <button
                    onClick={() => setNewStock(newStock + 1)}
                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                  >
                    <PlusIcon className="w-4 h-4" />
                  </button>
                </div>
                
                {newStock !== selectedProduct.stock && (
                  <p className="text-sm mt-2">
                    Perubahan: 
                    <span className={`ml-1 font-medium ${
                      newStock > selectedProduct.stock ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {newStock > selectedProduct.stock ? '+' : ''}
                      {newStock - selectedProduct.stock}
                    </span>
                  </p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Alasan Penyesuaian *
                </label>
                <textarea
                  value={adjustmentReason}
                  onChange={(e) => setAdjustmentReason(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Masukkan alasan penyesuaian stock"
                  rows={3}
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowStockModal(false)}
                className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleStockUpdate}
                disabled={!adjustmentReason.trim() || newStock === selectedProduct.stock}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}