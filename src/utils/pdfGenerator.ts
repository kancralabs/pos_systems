import jsPDF from 'jspdf';
import { Invoice } from '@/types';
import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export const generateInvoicePDF = (invoice: Invoice) => {
  const pdf = new jsPDF();
  
  // Company Header
  pdf.setFontSize(20);
  pdf.setFont('helvetica', 'bold');
  pdf.text('BETA MART', 20, 20);
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Jl. Contoh No. 123, Jakarta', 20, 30);
  pdf.text('Telp: (021) 1234-5678', 20, 35);
  pdf.text('Email: info@betamart.com', 20, 40);
  
  // Invoice Title
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('INVOICE', 140, 20);
  
  // Invoice Details
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`No: ${invoice.id}`, 140, 30);
  pdf.text(`Tanggal: ${format(new Date(invoice.date), 'dd MMMM yyyy HH:mm', { locale: id })}`, 140, 35);
  
  // Customer Info
  if (invoice.customerName) {
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Kepada:', 20, 55);
    
    pdf.setFontSize(10);
    pdf.setFont('helvetica', 'normal');
    pdf.text(invoice.customerName, 20, 65);
    if (invoice.customerPhone) {
      pdf.text(`Telp: ${invoice.customerPhone}`, 20, 70);
    }
  }
  
  // Table Header
  const startY = invoice.customerName ? 85 : 65;
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  
  // Table lines
  pdf.line(20, startY, 190, startY);
  pdf.text('No', 25, startY + 7);
  pdf.text('Nama Produk', 40, startY + 7);
  pdf.text('Harga', 110, startY + 7);
  pdf.text('Qty', 140, startY + 7);
  pdf.text('Total', 160, startY + 7);
  pdf.line(20, startY + 10, 190, startY + 10);
  
  // Table Content
  pdf.setFont('helvetica', 'normal');
  let currentY = startY + 20;
  
  invoice.items.forEach((item, index) => {
    const itemTotal = item.product.price * item.quantity;
    
    pdf.text((index + 1).toString(), 25, currentY);
    pdf.text(item.product.name, 40, currentY);
    pdf.text(formatCurrency(item.product.price), 110, currentY);
    pdf.text(item.quantity.toString(), 140, currentY);
    pdf.text(formatCurrency(itemTotal), 160, currentY);
    
    currentY += 10;
  });
  
  // Total Section
  pdf.line(20, currentY, 190, currentY);
  currentY += 10;
  
  pdf.setFont('helvetica', 'normal');
  pdf.text('Subtotal:', 130, currentY);
  pdf.text(formatCurrency(invoice.subtotal), 160, currentY);
  
  currentY += 10;
  pdf.text('Pajak (10%):', 130, currentY);
  pdf.text(formatCurrency(invoice.tax), 160, currentY);
  
  currentY += 10;
  pdf.setFont('helvetica', 'bold');
  pdf.text('TOTAL:', 130, currentY);
  pdf.text(formatCurrency(invoice.total), 160, currentY);
  
  // Footer
  currentY += 30;
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Terima kasih atas kunjungan Anda!', 20, currentY);
  pdf.text('Barang yang sudah dibeli tidak dapat dikembalikan', 20, currentY + 5);
  
  // Download the PDF
  pdf.save(`Invoice-${invoice.id}.pdf`);
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};