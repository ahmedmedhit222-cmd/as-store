import React, { useState } from 'react';
import axios from 'axios';
import ReactQuill from 'react-quill'; 
import 'react-quill/dist/quill.snow.css'; 

function AddProduct() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState(''); 
  const [image, setImage] = useState('');            

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // إرسال البيانات للسيرفر (تأكد أن السيرفر يعمل على بورت 5000)
      await axios.post('https://as-store-production.up.railway.app', { 
        name, 
        price, 
        description, 
        image 
      });
      alert("✅ مبروك! المنتج اتسجل بالصورة والوصف.");
    } catch (err) {
      alert("❌ حصل خطأ أثناء الحفظ، تأكد من تشغيل السيرفر.");
    }
  };

  return (
    <div className="p-8 bg-white rounded-[2rem] shadow-sm text-right" dir="rtl">
      <h2 className="text-2xl font-black mb-6 text-indigo-600">إضافة منتج جديد لـ 𝐀𝐒_𝐬𝐭𝐨𝐫𝐞</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input type="text" placeholder="اسم المنتج" className="w-full p-4 border rounded-2xl outline-none" onChange={e => setName(e.target.value)} />
        <input type="number" placeholder="السعر" className="w-full p-4 border rounded-2xl outline-none" onChange={e => setPrice(e.target.value)} />
        <input type="text" placeholder="ضع رابط الصورة هنا (URL)" className="w-full p-4 border rounded-2xl outline-none" onChange={e => setImage(e.target.value)} />
        
        <div className="text-right">
          <label className="block mb-2 font-bold text-gray-700 font-sans">تفاصيل المنتج (الوصف):</label>
          <div className="rounded-2xl overflow-hidden border border-gray-200">
            <ReactQuill theme="snow" value={description} onChange={setDescription} />
          </div>
        </div>

        <button className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all">
          حفظ ونشر المنتج 🚀
        </button>
      </form>
    </div>
  );
}

export default AddProduct;