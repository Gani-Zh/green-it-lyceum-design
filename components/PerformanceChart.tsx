"use client"; // Графики должны вычислять размер экрана, поэтому они работают только на стороне клиента (в браузере)

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// Фейковые данные (история генерации энергии за день)
const data = [
  { time: "08:00", solar: 1.2, wind: 2.1 },
  { time: "10:00", solar: 2.5, wind: 1.8 },
  { time: "12:00", solar: 4.5, wind: 1.2 },
  { time: "14:00", solar: 4.2, wind: 2.5 },
  { time: "16:00", solar: 2.8, wind: 3.0 },
  { time: "18:00", solar: 0.9, wind: 3.5 },
];

export default function PerformanceChart() {
  return (
    // Используем тот же стиль "матового стекла", что и в карточках
    <div className="bg-white/70 backdrop-blur-md rounded-[1rem] p-6 shadow-sm border border-white/50 w-full mt-8">
      <h2 className="text-xl font-bold text-primary font-serif mb-6">
        Энергетическая кривая (Performance Curve)
      </h2>
      
      {/* Строгая высота для графика, чтобы избежать сбоя и цикла */}
      <div className="w-full h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            
            {/* Настраиваем красивые градиенты для заливки графика */}
            <defs>
              <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff9563" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#ff9563" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorWind" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00FBFB" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#00FBFB" stopOpacity={0} />
              </linearGradient>
            </defs>

            {/* Сетка на заднем плане (только горизонтальные линии) */}
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e2dd" />
            
            {/* Оси X и Y */}
            <XAxis dataKey="time" stroke="#727974" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#727974" fontSize={12} tickLine={false} axisLine={false} />
            
            {/* Всплывающая подсказка при наведении мышки */}
            <Tooltip 
              contentStyle={{ backgroundColor: '#fcf9f4', borderRadius: '0.5rem', border: 'none', color: '#1c1c19' }}
            />
            
            {/* Сами кривые */}
            <Area type="monotone" dataKey="wind" name="Ветер (kW)" stroke="#00FBFB" strokeWidth={2} fillOpacity={1} fill="url(#colorWind)" />
            <Area type="monotone" dataKey="solar" name="Солнце (kW)" stroke="#99461b" strokeWidth={2} fillOpacity={1} fill="url(#colorSolar)" />
            
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}