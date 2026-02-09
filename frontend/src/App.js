import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import AddProduct from './AddProduct';
import ProductList from './ProductList';
import Dashboard from './Dashboard';
import OrdersList from './OrdersList';
import CustomersList from './CustomersList';
import StoreFront from './StoreFront'; // استيراد واجهة العميل الجديدة
import Login from './Login';           // استيراد صفحة تسجيل الدخول
import React, { useState } from 'react';

function App() {
  // حالة التوكن للتحقق من هوية المدير
  const [token, setToken] = useState(localStorage.getItem('token'));

  return (
    <Router>
      <Routes>
        {/* 1. واجهة العميل العامة - متاحة للجميع بدون تسجيل دخول */}
        <Route path="/shop" element={<StoreFront />} />

        {/* 2. صفحة تسجيل الدخول لمدير المتجر */}
        <Route path="/login" element={!token ? <Login setToken={setToken} /> : <Navigate to="/" />} />

        {/* 3. حماية لوحة تحكم متجر 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞 */}
        <Route
          path="/*"
          element={
            token ? (
              <div className="flex flex-row-reverse bg-gray-50 min-h-screen font-sans">
                {/* القائمة الجانبية للمدير */}
                <Sidebar />

                {/* المحتوى الرئيسي للمدير */}
                <div className="mr-64 w-full p-8 text-right" dir="rtl">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/products" element={
                      <div className="space-y-10">
                        <AddProduct />
                        <div className="bg-white p-4 rounded-xl shadow-sm">
                          <ProductList />
                        </div>
                      </div>
                    } />
                    <Route path="/orders" element={<OrdersList />} />
                    <Route path="/customers" element={<CustomersList />} />
                    {/* إعادة توجيه أي رابط خطأ إلى الرئيسية */}
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </div>
              </div>
            ) : (
              /* إذا حاول شخص دخول لوحة التحكم بدون توكن، يتم تحويله للمتجر العام */
              <Navigate to="/shop" />
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;