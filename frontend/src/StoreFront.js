import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ShoppingCart, Tag, ShoppingBag, Gift, Search } from 'lucide-react';
import Cart from './Cart'; 

function StoreFront() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    axios.get('https://as-store-production.up.railway.app')
      .then(res => {
        const activeProducts = res.data.filter(p => p.status === 'active');
        setProducts(activeProducts);
      });
  }, []);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product) => {
    const existingItem = cartItems.find(item => item._id === product._id);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
    setIsCartOpen(true); 
  };

  const updateQuantity = (id, newQty) => {
    setCartItems(cartItems.map(item => item._id === id ? { ...item, quantity: newQty } : item));
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter(item => item._id !== id));
  };

  const handleCheckout = async () => {
    const customerName = prompt("يرجى إدخال اسمك لإتمام الطلب من 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞:");
    if (!customerName) return;

    const orderData = {
      orderId: "AS-" + Math.floor(Math.random() * 10000),
      customerName: customerName,
      totalAmount: cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0),
      status: 'pending'
    };

    try {
      await axios.post('https://as-store-production.up.railway.app', orderData);
      alert("✅ تم إرسال طلبك بنجاح! شكراً لثقتك بمتجر 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞");
      setCartItems([]);
      setIsCartOpen(false);
    } catch (err) {
      alert("❌ حدث خطأ أثناء إرسال الطلب، يرجى المحاولة لاحقاً");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-4 md:p-8" dir="rtl">
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cartItems={cartItems}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        checkout={handleCheckout}
      />

      <button 
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-10 left-10 bg-indigo-600 text-white p-5 rounded-2xl shadow-[0_20px_50px_rgba(79,70,229,0.3)] z-50 hover:scale-110 active:scale-95 transition-all flex items-center"
      >
        <span className="bg-rose-500 text-white text-xs absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center font-bold border-4 border-white">
          {cartItems.length}
        </span>
        <ShoppingBag size={24} />
      </button>

      <header className="text-center mb-10">
        <div className="inline-block bg-indigo-100 text-indigo-700 px-4 py-1 rounded-full text-sm font-bold mb-4">
          مرحباً بك في عالم التميز ✨
        </div>
        <h1 className="text-5xl font-black text-slate-900 mb-2">𝐀𝐒_𝐬𝐭𝐨𝐫𝐞</h1>
        <p className="text-slate-500 font-medium">أفضل المنتجات المختارة بعناية من أجلك</p>
      </header>

      <div className="max-w-7xl mx-auto mb-16 overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-800 p-1 shadow-2xl">
        <div className="rounded-[2.4rem] bg-slate-900/40 backdrop-blur-sm p-8 md:p-16 flex flex-col md:flex-row items-center justify-between relative overflow-hidden">
          <div className="text-right z-10 relative">
            <div className="flex items-center justify-end mb-4 text-yellow-400 font-bold tracking-widest uppercase text-sm">
              <Gift size={18} className="ml-2" /> عرض لفترة محدودة
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
              خصومات الموسم في <br/> 
              <span className="text-indigo-400 font-mono">𝐀𝐒_𝐬𝐭𝐨𝐫𝐞</span> 🚀
            </h2>
            <p className="text-indigo-100 text-xl max-w-lg mb-8 opacity-90">
              استمتع بخصم يصل إلى <span className="text-white font-black text-3xl">50%</span> على جميع الإلكترونيات والملابس المختارة.
            </p>
            <button className="bg-white text-indigo-900 px-10 py-4 rounded-2xl font-black text-lg hover:bg-indigo-50 hover:shadow-xl transition-all active:scale-95">
              ابدأ التسوق الآن
            </button>
          </div>
          <div className="mt-10 md:mt-0 opacity-20 md:opacity-30 transform rotate-12 scale-150">
             <ShoppingBag size={280} className="text-white" />
          </div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-purple-500 rounded-full blur-[100px] opacity-20"></div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mb-12">
        <div className="relative group max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="ابحث عن منتجك المفضل في 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞..."
            className="w-full p-6 pr-16 rounded-[2rem] border-none shadow-lg focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all text-lg font-medium bg-white"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute top-1/2 right-6 transform -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors">
            <Search size={28} />
          </div>
        </div>
        {searchTerm && (
          <p className="text-center mt-6 text-slate-500 font-bold">
            نتائج البحث عن: <span className="text-indigo-600">"{searchTerm}"</span>
          </p>
        )}
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.length > 0 ? filteredProducts.map(product => (
          <div key={product._id} className="product-card bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden group flex flex-col">
            
            {/* --- تعديل رقم 3: عرض الصورة الحقيقية --- */}
            <div className="h-64 bg-slate-50 relative overflow-hidden flex items-center justify-center">
              {product.image ? (
                <img 
                  src={product.image} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt={product.name} 
                />
              ) : (
                <div className="flex flex-col items-center text-slate-300">
                  <Tag size={48} className="mb-2 opacity-20" />
                  <span className="text-xs font-bold italic">لا توجد صورة للمنتج</span>
                </div>
              )}
              <div className="absolute inset-0 bg-indigo-900 opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
              <h3 className="text-xl font-black text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">
                {product.name}
              </h3>
              
              {/* --- تعديل رقم 3: عرض الوصف المنسق (HTML) --- */}
              <div 
                className="text-slate-500 text-sm mb-6 leading-relaxed line-clamp-3 overflow-hidden flex-grow"
                dangerouslySetInnerHTML={{ __html: product.description || "لا يوجد وصف متوفر." }}
              />
              
              <div className="flex justify-between items-center flex-row-reverse border-t pt-6 mt-auto">
                <div className="text-left">
                  <span className="text-2xl font-black text-indigo-600 block leading-none">{product.price}</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">ر.س شامل الضريبة</span>
                </div>
                <button 
                  onClick={() => addToCart(product)}
                  className="bg-slate-900 text-white p-4 rounded-2xl hover:bg-indigo-600 transition-all active:scale-90 shadow-lg"
                >
                  <ShoppingCart size={22} />
                </button>
              </div>
            </div>
          </div>
        )) : (
          <div className="col-span-full text-center py-24 bg-white rounded-[3rem] border-2 border-dashed border-slate-200">
            <Search size={64} className="mx-auto text-slate-200 mb-4" />
            <h3 className="text-2xl font-black text-slate-400 italic">
              عذراً.. لا يوجد منتج بهذا الاسم في 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞 حالياً 🔍
            </h3>
          </div>
        )}
      </div>

      <footer className="mt-32 bg-white border-t py-20 px-4" dir="rtl">
          <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-3xl font-black text-indigo-600 mb-8 font-mono italic">𝐀𝐒_𝐬𝐭𝐨𝐫𝐞</h3>
              <p className="text-slate-500 mb-10 text-lg">نحن نهتم بأدق التفاصيل لنقدم لك تجربة تسوق لا تُنسى.</p>
              
              <div className="flex justify-center space-x-10 space-x-reverse mb-16">
                  <a href="https://wa.me/201098568187" target="_blank" rel="noreferrer" className="group flex flex-col items-center">
                      <div className="w-16 h-16 bg-[#25D366] rounded-2xl flex items-center justify-center shadow-xl group-hover:-translate-y-2 transition-transform">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" className="w-10 h-10" alt="WhatsApp" />
                      </div>
                      <span className="mt-3 text-xs font-bold text-slate-400 group-hover:text-green-600 transition-colors">واتساب</span>
                  </a>

                  <a href="https://www.facebook.com/share/17y4qgvoXx/" target="_blank" rel="noreferrer" className="group flex flex-col items-center">
                      <div className="w-16 h-16 bg-[#1877F2] rounded-2xl flex items-center justify-center shadow-xl group-hover:-translate-y-2 transition-transform">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" className="w-10 h-10" alt="Facebook" />
                      </div>
                      <span className="mt-3 text-xs font-bold text-slate-400 group-hover:text-blue-600 transition-colors">فيسبوك</span>
                  </a>

                  <a href="https://www.instagram.com/ahmed_medhit_sw?igsh=MWtib3JhanU5bjE1Nw==" target="_blank" rel="noreferrer" className="group flex flex-col items-center">
                      <div className="w-16 h-16 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-2xl flex items-center justify-center shadow-xl group-hover:-translate-y-2 transition-transform">
                          <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" className="w-10 h-10" alt="Instagram" />
                      </div>
                      <span className="mt-3 text-xs font-bold text-slate-400 group-hover:text-pink-600 transition-colors">انستجرام</span>
                  </a>
              </div>
              
              <div className="text-slate-400 text-xs font-medium tracking-widest border-t pt-8">
                  © 2026 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞 | DESIGNED WITH L❤️VE BY AHMED MEDHAT
              </div>
          </div>
      </footer>
    </div>
  );
}

export default StoreFront;