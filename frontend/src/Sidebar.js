import React from 'react';
import { LayoutDashboard, Package, Users, ShoppingCart, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
  const location = useLocation(); // لمعرفة الصفحة الحالية وتلوين الزر النشط

  // دالة لتحديد شكل الزر إذا كان نشطاً أو عادياً
  const linkClass = (path) => `
    flex items-center justify-end space-x-2 p-3 rounded-lg transition-all duration-200
    ${location.pathname === path 
      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' 
      : 'text-gray-400 hover:bg-gray-800 hover:text-white'}
  `;

  return (
    <div className="w-64 bg-[#0f172a] text-white min-h-screen p-5 fixed right-0 top-0 text-right shadow-2xl z-50">
      {/* الشعار المحدث - 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞 */}
      <div className="flex items-center justify-end mb-10 px-2">
        <h1 className="text-2xl font-black bg-gradient-to-l from-indigo-400 to-blue-400 bg-clip-text text-transparent">
          𝐀𝐒_𝐬𝐭𝐨𝐫𝐞
        </h1>
        <div className="w-8 h-8 bg-indigo-600 rounded-lg ml-3 flex items-center justify-center shadow-lg shadow-indigo-600/40">
          <span className="text-white font-bold text-xl tracking-tighter">A</span>
        </div>
      </div>

      {/* الروابط التنقلية */}
      <nav className="space-y-2">
        <p className="text-xs text-gray-500 font-bold mb-4 pr-2">لوحة التحكم</p>
        
        <Link to="/" className={linkClass('/')}>
          <span className="font-medium">الرئيسية</span> 
          <LayoutDashboard size={20} className="ml-2" />
        </Link>

        <Link to="/products" className={linkClass('/products')}>
          <span className="font-medium">المخزون والمنتجات</span> 
          <Package size={20} className="ml-2" />
        </Link>

        <Link to="/orders" className={linkClass('/orders')}>
          <span className="font-medium">فواتير المبيعات</span> 
          <ShoppingCart size={20} className="ml-2" />
        </Link>

        <Link to="/customers" className={linkClass('/customers')}>
          <span className="font-medium">قاعدة العملاء</span> 
          <Users size={20} className="ml-2" />
        </Link>

        <div className="pt-10">
          <p className="text-xs text-gray-500 font-bold mb-4 pr-2">الإعدادات</p>
          <Link to="/settings" className={linkClass('/settings')}>
            <span className="font-medium">إعدادات 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞</span> 
            <Settings size={20} className="ml-2" />
          </Link>
        </div>
      </nav>

      {/* بطاقة المستخدم في الأسفل */}
      <div className="absolute bottom-5 right-5 left-5 bg-gray-800/50 p-3 rounded-xl flex items-center justify-between flex-row-reverse">
        <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center text-sm font-bold border border-indigo-400">
          AS
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-white">مدير المتجر</p>
          <p className="text-[10px] text-gray-400">info@as-store.com</p>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;