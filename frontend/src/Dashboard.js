import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Package, DollarSign, CheckCircle } from 'lucide-react';

function Dashboard() {
  const [stats, setStats] = useState({ totalProducts: 0, totalStockValue: 0, activeProducts: 0 });

  useEffect(() => {
    axios.get('https://as-store-production.up.railway.app')
      .then(res => setStats(res.data))
      .catch(err => console.log(err));
  }, []);

  const Card = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
      <div className={`p-4 rounded-full ${color} text-white`}>
        <Icon size={24} />
      </div>
      <div className="text-right">
        <p className="text-gray-500 text-sm">{title}</p>
        <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
      </div>
    </div>
  );

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-8 text-right text-gray-800">إحصائيات المتجر</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="إجمالي قيمة المخزون" value={`${stats.totalStockValue} ر.س`} icon={DollarSign} color="bg-green-500" />
        <Card title="المنتجات النشطة" value={stats.activeProducts} icon={CheckCircle} color="bg-blue-500" />
        <Card title="عدد المنتجات الكلي" value={stats.totalProducts} icon={Package} color="bg-purple-500" />
      </div>
    </div>
  );
}

export default Dashboard;