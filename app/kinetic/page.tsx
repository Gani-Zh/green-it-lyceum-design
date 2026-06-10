"use client";

// Обрати внимание: так как мы теперь в папке app/kinetic, 
// чтобы выйти к компонентам, нужно написать ../../
import Card from "../../components/Card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Footprints, Activity } from "lucide-react";

// Фейковые данные о том, на каком этаже школьники бегают активнее всего
const data = [
  { name: "1 этаж (Главный холл)", value: 45.2 },
  { name: "2 этаж (Точные науки)", value: 25.1 },
  { name: "3 этаж (Библиотека)", value: 14.6 },
];

// Цвета для нашей диаграммы (Terracotta, светлая Terracotta и Forest Deep)
const COLORS = ["#99461b", "#ff9563", "#03251a"];

export default function KineticPage() {
  return (
    <main className="p-8 relative min-h-screen overflow-hidden">
      {/* СЛОЙ 0: Фоновое биолюминесцентное свечение (зеленое) */}
      <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-neon-green opacity-20 blur-[100px] rounded-full -z-10 animate-pulse pointer-events-none"></div>
      
      <div className="relative z-20">
        {/* Красивый заголовок страницы с иконкой */}
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-white/70 backdrop-blur-md p-3 rounded-full border border-white/50">
            <Footprints className="text-secondary" size={32} />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-primary font-serif">
              Аналитика шагов
            </h1>
            <p className="text-on-surface-variant font-sans mt-2">
              Детальный анализ генерации кинетической энергии (Kinetic Pulse).
            </p>
          </div>
        </div>

        {/* Сетка из двух колонок для графиков и статистики */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Левая карточка с круговой диаграммой */}
          <Card>
            <h2 className="text-xl font-bold text-primary font-serif mb-6 flex items-center gap-2">
              <Activity className="text-secondary" size={24} />
              Активность по этажам
            </h2>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  {/* Сам "бублик" с отступом между секциями (paddingAngle) */}
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fcf9f4', borderRadius: '0.5rem', border: 'none', color: '#1c1c19' }}
                    itemStyle={{ color: '#1c1c19', fontWeight: 'bold' }}
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Правая карточка с текстовой статистикой */}
          <Card>
             <h2 className="text-xl font-bold text-primary font-serif mb-6">Инсайты системы</h2>
             <div className="space-y-6">
                <div className="border-b border-surface-variant pb-4">
                  <p className="text-sm text-gray-500 mb-1">Пиковые часы нагрузки</p>
                  <p className="text-2xl font-bold text-primary">
                    10:45 – 11:05 <span className="text-sm font-normal text-gray-500">(Большая перемена)</span>
                  </p>
                </div>
                <div className="border-b border-surface-variant pb-4">
                  <p className="text-sm text-gray-500 mb-1">Общая генерация за сегодня</p>
                  <p className="text-2xl font-bold text-secondary">
                    84.9 <span className="text-sm font-normal text-gray-500">W</span>
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Экологический эквивалент</p>
                  <p className="text-lg font-medium text-primary">
                    Заряжено 12 смартфонов 📱
                  </p>
                </div>
             </div>
          </Card>

        </div>
      </div>
    </main>
  );
}