import { Product, Invoice, SalesStats, StockAdjustment } from '@/types';

// Dummy Products Data
export const products: Product[] = [
  {
    id: '1',
    name: 'Indomie Goreng',
    price: 3500,
    stock: 150,
    category: 'Makanan',
    image: '/api/placeholder/150/150',
    barcode: '8998866200015',
    description: 'Mie instan rasa ayam bawang'
  },
  {
    id: '2',
    name: 'Coca Cola 330ml',
    price: 5000,
    stock: 200,
    category: 'Minuman',
    image: '/api/placeholder/150/150',
    barcode: '8998866200016',
    description: 'Minuman soda cola'
  },
  {
    id: '3',
    name: 'Teh Botol Sosro 450ml',
    price: 4000,
    stock: 100,
    category: 'Minuman',
    image: '/api/placeholder/150/150',
    barcode: '8998866200017',
    description: 'Teh manis dalam kemasan botol'
  },
  {
    id: '4',
    name: 'Beras Premium 5kg',
    price: 65000,
    stock: 50,
    category: 'Bahan Pokok',
    image: '/api/placeholder/150/150',
    barcode: '8998866200018',
    description: 'Beras premium kualitas terbaik'
  },
  {
    id: '5',
    name: 'Minyak Goreng 1L',
    price: 18000,
    stock: 75,
    category: 'Bahan Pokok',
    image: '/api/placeholder/150/150',
    barcode: '8998866200019',
    description: 'Minyak goreng kemasan 1 liter'
  },
  {
    id: '6',
    name: 'Sabun Mandi Lifebuoy',
    price: 3000,
    stock: 120,
    category: 'Perawatan',
    image: '/api/placeholder/150/150',
    barcode: '8998866200020',
    description: 'Sabun mandi antibakteri'
  },
  {
    id: '7',
    name: 'Shampo Head & Shoulders',
    price: 15000,
    stock: 60,
    category: 'Perawatan',
    image: '/api/placeholder/150/150',
    barcode: '8998866200021',
    description: 'Shampo anti ketombe'
  },
  {
    id: '8',
    name: 'Susu UHT Frisian Flag 250ml',
    price: 4500,
    stock: 80,
    category: 'Minuman',
    image: '/api/placeholder/150/150',
    barcode: '8998866200022',
    description: 'Susu UHT rasa plain'
  },
  {
    id: '9',
    name: 'Kopi Kapal Api 165g',
    price: 12000,
    stock: 40,
    category: 'Minuman',
    image: '/api/placeholder/150/150',
    barcode: '8998866200023',
    description: 'Kopi bubuk premium'
  },
  {
    id: '10',
    name: 'Gula Pasir 1kg',
    price: 14000,
    stock: 90,
    category: 'Bahan Pokok',
    image: '/api/placeholder/150/150',
    barcode: '8998866200024',
    description: 'Gula pasir putih kemasan 1kg'
  }
];

// Dummy Invoices Data
export const invoices: Invoice[] = [
  {
    id: 'INV-001',
    date: '2024-10-31T10:30:00Z',
    items: [
      { product: products[0], quantity: 2 },
      { product: products[1], quantity: 1 }
    ],
    subtotal: 12000,
    tax: 1200,
    total: 13200,
    customerName: 'Ahmad Rizki',
    customerPhone: '081234567890'
  },
  {
    id: 'INV-002',
    date: '2024-10-31T11:15:00Z',
    items: [
      { product: products[3], quantity: 1 },
      { product: products[4], quantity: 2 }
    ],
    subtotal: 101000,
    tax: 10100,
    total: 111100,
    customerName: 'Siti Nurhaliza'
  },
  {
    id: 'INV-003',
    date: '2024-10-31T14:20:00Z',
    items: [
      { product: products[5], quantity: 3 },
      { product: products[6], quantity: 1 },
      { product: products[2], quantity: 2 }
    ],
    subtotal: 32000,
    tax: 3200,
    total: 35200
  }
];

// Dummy Sales Statistics
export const salesStats: SalesStats = {
  totalSales: 2850000,
  totalOrders: 156,
  totalProducts: 10,
  todaySales: 159500,
  dailySales: [
    { date: '2024-10-25', sales: 320000 },
    { date: '2024-10-26', sales: 410000 },
    { date: '2024-10-27', sales: 380000 },
    { date: '2024-10-28', sales: 450000 },
    { date: '2024-10-29', sales: 520000 },
    { date: '2024-10-30', sales: 610000 },
    { date: '2024-10-31', sales: 159500 }
  ],
  topProducts: [
    { product: products[0], sold: 45 },
    { product: products[1], sold: 38 },
    { product: products[2], sold: 32 },
    { product: products[4], sold: 28 },
    { product: products[5], sold: 25 }
  ]
};

// Dummy Stock Adjustments
export const stockAdjustments: StockAdjustment[] = [
  {
    id: 'ADJ-001',
    productId: '1',
    productName: 'Indomie Goreng',
    previousStock: 100,
    newStock: 150,
    adjustment: 50,
    reason: 'Restock barang masuk',
    date: '2024-10-31T09:00:00Z'
  },
  {
    id: 'ADJ-002',
    productId: '2',
    productName: 'Coca Cola 330ml',
    previousStock: 180,
    newStock: 200,
    adjustment: 20,
    reason: 'Tambah stock promosi',
    date: '2024-10-31T09:30:00Z'
  },
  {
    id: 'ADJ-003',
    productId: '4',
    productName: 'Beras Premium 5kg',
    previousStock: 55,
    newStock: 50,
    adjustment: -5,
    reason: 'Koreksi stock fisik',
    date: '2024-10-30T16:00:00Z'
  }
];

// Categories
export const categories = [
  'Semua',
  'Makanan',
  'Minuman',
  'Bahan Pokok',
  'Perawatan'
];