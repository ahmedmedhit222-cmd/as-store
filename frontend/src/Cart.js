import React from 'react';
import { ShoppingCart, Trash2, X } from 'lucide-react';

function Cart({ cartItems, removeFromCart, updateQuantity, checkout, isOpen, onClose }) {
  const total = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex justify-end">
      <div className="bg-white w-full max-w-md h-full shadow-2xl p-6 flex flex-col animate-in slide-in-from-left duration-300">
        <div className="flex justify-between items-center mb-8 border-b pb-4">
          <button onClick={onClose} className="text-gray-400 hover:text-red-500 transition-colors">
            <X size={24} />
          </button>
          <h2 className="text-2xl font-black flex items-center text-indigo-600">
            سلة المشتريات <ShoppingCart className="ml-2" />
          </h2>
        </div>

        <div className="flex-grow overflow-y-auto space-y-4">
          {cartItems.length === 0 ? (
            <p className="text-center text-gray-400 mt-20">السلة فارغة حالياً..</p>
          ) : (
            cartItems.map(item => (
              <div key={item._id} className="flex items-center justify-between bg-gray-50 p-4 rounded-2xl border border-gray-100">
                <button onClick={() => removeFromCart(item._id)} className="text-red-400 hover:text-red-600">
                  <Trash2 size={18} />
                </button>
                <div className="flex items-center space-x-4 space-x-reverse">
                  <div className="text-right">
                    <h4 className="font-bold text-gray-800">{item.name}</h4>
                    <p className="text-indigo-600 font-bold text-sm">{item.price} ر.س</p>
                    <div className="flex items-center mt-2 border rounded-lg overflow-hidden w-24 bg-white">
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="px-2 py-1 bg-gray-100 hover:bg-gray-200">+</button>
                      <span className="flex-grow text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, Math.max(1, item.quantity - 1))} className="px-2 py-1 bg-gray-100 hover:bg-gray-200">-</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t pt-6 mt-6">
          <div className="flex justify-between items-center mb-6 flex-row-reverse">
            <span className="text-2xl font-black text-gray-800">{total} ر.س</span>
            <span className="text-gray-500 font-bold">الإجمالي الكلي</span>
          </div>
          <button 
            disabled={cartItems.length === 0}
            onClick={checkout}
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-lg disabled:bg-gray-300"
          >
            إتمام الطلب الآن
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;