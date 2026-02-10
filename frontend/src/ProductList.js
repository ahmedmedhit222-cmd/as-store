import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Trash2, Edit3 } from 'lucide-react';

function ProductList() {
  const [products, setProducts] = useState([]);
  // الخطوة 1: التحقق من وجود التوكن (هل الداخل هو المدير؟)
  const isAdmin = localStorage.getItem('token'); 

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = async () => {
    const res = await axios.get('https://as-store-production.up.railway.app');
    setProducts(res.data);
  };

  // دالة الحذف
  const handleDelete = async (id) => {
    if (window.confirm("هل أنت متأكد من حذف هذا المنتج نهائياً؟")) {
      try {
        await axios.delete('https://as-store-production.up.railway.app/api/products/${id}');
        fetchProducts(); // تحديث القائمة بعد الحذف
      } catch (err) {
        alert("فشل الحذف");
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <table className="w-full text-right">
        <thead className="bg-gray-50 text-gray-600 border-b">
          <tr>
            {/* إخفاء عنوان "إجراءات" إذا لم يكن مديراً */}
            {isAdmin && <th className="p-4">إجراءات</th>}
            <th className="p-4">الحالة</th>
            <th className="p-4">السعر</th>
            <th className="p-4">SKU</th>
            <th className="p-4">اسم المنتج</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product._id} className="border-b hover:bg-gray-50 transition-colors">
              
              {/* التعديل الجوهري: حماية أزرار التحكم بشرط isAdmin */}
              {isAdmin && (
                <td className="p-4 flex space-x-3 justify-end">
                  <button 
                    onClick={() => handleDelete(product._id)} 
                    className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                  <button className="text-blue-500 hover:bg-blue-50 p-2 rounded-lg transition-colors">
                    <Edit3 size={18} />
                  </button>
                </td>
              )}

              <td className="p-4">
                <span className={`px-2 py-1 rounded-full text-xs ${product.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {product.status === 'active' ? 'نشط' : 'غير نشط'}
                </span>
              </td>
              <td className="p-4 font-bold">{product.price} ر.س</td>
              <td className="p-4 text-gray-500 font-mono text-sm">{product.sku}</td>
              <td className="p-4 font-medium text-gray-800">{product.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;