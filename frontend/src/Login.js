import React, { useState } from 'react';
import axios from 'axios';

function Login({ setToken }) {
  const [form, setForm] = useState({ username: '', password: '' });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('https://as-store-production.up.railway.app', form);
      localStorage.setItem('token', res.data.token);
      setToken(res.data.token);
    } catch (err) {
      alert("بيانات الدخول غير صحيحة");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-md text-right">
        <h1 className="text-3xl font-black text-center mb-8 text-indigo-600 font-mono">𝐀𝐒_𝐬𝐭𝐨𝐫𝐞</h1>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold mb-2">اسم المستخدم</label>
            <input type="text" className="w-full p-3 border rounded-lg text-right outline-none focus:border-indigo-500" 
              onChange={e => setForm({...form, username: e.target.value})} required />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">كلمة المرور</label>
            <input type="password" className="w-full p-3 border rounded-lg text-right outline-none focus:border-indigo-500" 
              onChange={e => setForm({...form, password: e.target.value})} required />
          </div>
          <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-all">
            دخول النظام
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;