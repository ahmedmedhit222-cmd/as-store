import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { UserPlus, Mail, Phone } from 'lucide-react';

function CustomersList() {
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: '', email: '', phone: '' });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = () => {
    // جلب البيانات من السيرفر
    axios.get('https://as-store-production.up.railway.app')
      .then(res => setCustomers(res.data))
      .catch(err => console.log("خطأ في جلب العملاء", err));
  };

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    try {
      await axios.post('https://as-store-production.up.railway.app', newCustomer);
      setShowForm(false); // إغلاق النموذج بعد الإضافة
      fetchCustomers();   // تحديث القائمة
      alert("✅ تم تسجيل العميل بنجاح");
      setNewCustomer({ name: '', email: '', phone: '' });
    } catch (err) {
      alert("❌ خطأ: ربما البريد الإلكتروني مكرر");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-8 flex-row-reverse">
        <h2 className="text-2xl font-bold flex items-center text-gray-800">
          إدارة العملاء <UserPlus className="ml-2 text-purple-600" />
        </h2>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition-all shadow-md">
          {showForm ? 'إلغاء' : '+ إضافة عميل جديد'}
        </button>
      </div>

      {/* نموذج إضافة عميل سريع */}
      {showForm && (
        <form onSubmit={handleAddCustomer} className="bg-white p-6 rounded-xl shadow-lg mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 border-t-4 border-purple-500 animate-in slide-in-from-top duration-300">
          <input 
            type="text" placeholder="اسم العميل" className="border p-2 rounded-lg text-right outline-none focus:border-purple-500"
            onChange={e => setNewCustomer({...newCustomer, name: e.target.value})} required 
          />
          <input 
            type="email" placeholder="البريد الإلكتروني" className="border p-2 rounded-lg text-right outline-none focus:border-purple-500"
            onChange={e => setNewCustomer({...newCustomer, email: e.target.value})} required 
          />
          <input 
            type="text" placeholder="رقم الجوال" className="border p-2 rounded-lg text-right outline-none focus:border-purple-500"
            onChange={e => setNewCustomer({...newCustomer, phone: e.target.value})} required 
          />
          <button className="bg-green-600 text-white rounded-lg p-2 md:col-span-3 font-bold hover:bg-green-700 transition-colors">
            حفظ بيانات العميل
          </button>
        </form>
      )}

      {/* عرض العملاء على شكل كروت أنيقة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {customers.length > 0 ? customers.map(c => (
          <div key={c._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden hover:shadow-md transition-shadow">
            <div className="absolute top-0 right-0 w-2 h-full bg-purple-500"></div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">{c.name}</h3>
            <div className="space-y-2">
              <p className="text-gray-600 flex items-center justify-end text-sm">
                {c.email} <Mail size={16} className="ml-2 text-gray-400" />
              </p>
              <p className="text-gray-600 flex items-center justify-end text-sm">
                {c.phone} <Phone size={16} className="ml-2 text-gray-400" />
              </p>
            </div>
            <div className="mt-4 pt-4 border-t flex justify-between items-center">
              <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-medium">عميل نشط</span>
              <span className="text-gray-400 text-xs tracking-tighter">
                عضو منذ: {new Date(c.createdAt).toLocaleDateString('ar-EG')}
              </span>
            </div>
          </div>
        )) : (
          <div className="col-span-full text-center py-20 text-gray-400 bg-white rounded-2xl border-2 border-dashed">
            لا يوجد عملاء مسجلين حالياً.. ابدأ بإضافة أول عميل!
          </div>
        )}
      </div>
    </div>
  );
}

export default CustomersList;