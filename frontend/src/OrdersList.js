import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ShoppingBag, X, Printer } from 'lucide-react';

function OrdersList() {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [products, setProducts] = useState([]);
  const [newOrder, setNewOrder] = useState({ customerName: '', productId: '', quantity: 1 });

  useEffect(() => {
    fetchOrders();
    fetchProducts();
  }, []);

  const fetchOrders = () => {
    axios.get('https://as-store-production.up.railway.app').then(res => setOrders(res.data));
  };

  const fetchProducts = () => {
    axios.get('https://as-store-production.up.railway.app').then(res => setProducts(res.data));
  };

  // دالة طباعة الفاتورة
  const printInvoice = (order) => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head>
          <title>فاتورة - ${order.orderId}</title>
          <style>
            body { font-family: 'Arial', sans-serif; direction: rtl; padding: 40px; }
            .header { border-bottom: 2px solid #4f46e5; padding-bottom: 20px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
            .store-name { font-size: 32px; font-weight: bold; color: #4f46e5; }
            .invoice-title { font-size: 24px; color: #333; }
            .details { margin-bottom: 40px; }
            table { w-full border-collapse: collapse; width: 100%; margin-top: 20px; }
            th, td { border: 1px solid #ddd; padding: 12px; text-align: right; }
            th { bg-color: #f8fafc; }
            .total { font-size: 20px; font-weight: bold; margin-top: 30px; text-align: left; }
            .footer { margin-top: 50px; text-align: center; color: #777; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="store-name">𝐀𝐒_𝐬𝐭𝐨𝐫𝐞</div>
            <div class="invoice-title">فاتورة ضريبية مبسطة</div>
          </div>
          <div class="details">
            <p><strong>رقم الطلب:</strong> #${order.orderId}</p>
            <p><strong>تاريخ الطلب:</strong> ${new Date(order.orderDate).toLocaleDateString('ar-EG')}</p>
            <p><strong>العميل:</strong> ${order.customerName}</p>
          </div>
          <table>
            <thead>
              <tr>
                <th>البيان</th>
                <th>المبلغ الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>مشتريات متنوعة</td>
                <td>${order.totalAmount} ر.س</td>
              </tr>
            </tbody>
          </table>
          <div class="total">الإجمالي الصافي: ${order.totalAmount} ر.س</div>
          <div class="footer">شكراً لتعاملك مع 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞 - يرجى الاحتفاظ بالفاتورة لضمان حقوقك</div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  // ... (باقي كود إضافة الطلب handleCreateOrder من الخطوات السابقة)
  
  return (
    <div className="p-4 text-right">
       {/* (كود الهيدر والمودال كما هو في الخطوات السابقة) */}
       
       <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 text-center">إجراءات</th>
              <th className="p-4 text-center">المبلغ</th>
              <th className="p-4 text-center">العميل</th>
              <th className="p-4 text-center">رقم الطلب</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id} className="border-b hover:bg-gray-50">
                <td className="p-4 text-center">
                  <button 
                    onClick={() => printInvoice(order)}
                    className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-full transition-all"
                    title="طباعة الفاتورة"
                  >
                    <Printer size={20} />
                  </button>
                </td>
                <td className="p-4 text-center font-bold">{order.totalAmount} ر.س</td>
                <td className="p-4 text-center">{order.customerName}</td>
                <td className="p-4 text-center font-mono text-blue-600">#{order.orderId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default OrdersList;