import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Activity, Layers, CheckCircle } from 'lucide-react';
export default function Dashboard() {
  const [stats, setStats] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch('https://senk.senk.host/api/v1/proyectos.php')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTotal(data.length);
          const counts = data.reduce((acc, curr) => {
            acc[curr.estado] = (acc[curr.estado] || 0) + 1;
            return acc;
          }, {});
          
         const chartData = [
  { name: 'Producción', value: counts['producción'] || 0, color: '#10b981' }, // Verde Emerald
  { name: 'Mantenimiento', value: counts['mantenimiento'] || 0, color: '#f59e0b' }, // Naranja Amber
  { name: 'Desarrollo', value: counts['desarrollo'] || 0, color: '#3b82f6' } // Azul Blue
];
          setStats(chartData.filter(d => d.value > 0));
        }
      });
  }, []);

  return (
    <div className="p-6 md:p-10 text-white">
      <h1 className="text-4xl font-black uppercase italic italic mb-10">
        SYSTEM <span className="text-blue-500 text-2xl">STATUS</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Widget de Total */}
        <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 flex flex-col justify-center items-center">
          <Activity className="text-blue-500 mb-4" size={40} />
          <span className="text-5xl font-black">{total}</span>
          <p className="text-gray-500 uppercase tracking-widest text-[10px] mt-2 font-bold">Proyectos Totales</p>
        </div>

        {/* Gráfica Circular */}
        <div className="lg:col-span-2 bg-[#051e26]/50 border border-white/5 rounded-[3rem] p-8 backdrop-blur-md h-[350px]">
          <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-4">Distribución de Activos</h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stats}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {stats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#051e26', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '15px' }}
                itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
              />
              <Legend verticalAlign="middle" align="right" layout="vertical" />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}