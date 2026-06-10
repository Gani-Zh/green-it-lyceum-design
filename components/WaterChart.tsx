"use string"; // Опечатка? Нет, нужно "use client"
"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Данные, показывающие ритм лицея (всплески расхода воды на переменах)
const data = [
  { time: "08:00", consumption: 150, label: "Утро" },
  { time: "09:00", consumption: 180, label: "Урок 1" },
  { time: "09:45", consumption: 480, label: "Перемена" }, // Пик
  { time: "10:30", consumption: 160, label: "Урок 2" },
  { time: "11:30", consumption: 520, label: "Большая перемена" }, // Главный пик
  { time: "12:30", consumption: 190, label: "Урок 3" },
  { time: "14:00", consumption: 380, label: "Обед" }, // Пик
  { time: "16:00", consumption: 120, label: "Продленка" },
  { time: "18:00", consumption: 40,  label: "Вечер" },
];

export default function WaterChart() {
  return (
    <div className="bg-white/70 backdrop-blur-md rounded-[1rem] p-6 shadow-sm border border-white/50 w-full mt-8">
      <h2 className="text-xl font-bold text-primary font-serif mb-2">
        Анализ водопотребления (Литры / Час)
      </h2>
      <p className="text-sm text-gray-600 font-sans mb-6">
        Алгоритм фиксирует резкие пики расхода во время школьных перемен.
      </p>
      
      {/* Жестко заданная высота для стабильности */}
      <div className="w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            
            <defs>
              <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.6} /> {/* Голубой цвет */}
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e2dd" />
            <XAxis dataKey="time" stroke="#727974" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#727974" fontSize={12} tickLine={false} axisLine={false} />
            
            <Tooltip 
              contentStyle={{ backgroundColor: '#fcf9f4', borderRadius: '0.5rem', border: 'none', color: '#1c1c19' }}
              labelFormatter={(label, payload) => {
                if (payload && payload.length > 0) {
                  return `${label} (${payload[0].payload.label})`;
                }
                return label;
              }}
            />
            
            <Area 
              type="monotone" 
              dataKey="consumption" 
              name="Расход (л)" 
              stroke="#0284c7" 
              strokeWidth={3} 
              fillOpacity={1} 
              fill="url(#colorWater)" 
            />
            
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}