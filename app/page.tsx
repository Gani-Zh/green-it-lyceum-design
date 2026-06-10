import Image from "next/image";
import LiveSensor from "../components/LiveSensor";
import PerformanceChart from "../components/PerformanceChart";

export default function Home() {
  return (
    <main className="p-6 md:p-10 space-y-8 animate-fade-in flex-1">
      
      {/* НОВЫЙ БЛОК: Главный баннер с фото лицея */}
      <div className="relative w-full h-64 md:h-80 rounded-[1.5rem] overflow-hidden shadow-sm border border-white/50 flex items-end p-6 md:p-10">
        <Image
          src="/school-building.jpg"
          alt="IT-Lyceum Aktau"
          fill
          className="object-cover z-0 hover:scale-105 transition-transform duration-700"
        />
        {/* Градиентное затемнение (стеклянный эффект), чтобы текст легко читался */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#005088]/90 via-[#005088]/30 to-transparent z-10"></div>
        
        {/* Текст поверх картинки */}
        <div className="relative z-20 text-white">
          <h1 className="text-3xl md:text-5xl font-bold font-serif mb-2">
            Green IT-Lyceum
          </h1>
          <p className="text-sm md:text-base opacity-90 font-sans max-w-2xl">
            Единый центр управления устойчивым развитием. Сводная аналитика потребления ресурсов и генерации экологически чистой энергии.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-primary font-serif px-2">Сводка (Live)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <LiveSensor title="Солнечная панель" value={4.5} unit="kW" icon="☀️" />
          <LiveSensor title="Ветрогенератор" value={2.14} unit="kW" icon="🌬️" />
          <LiveSensor title="Кинетика шагов" value={84.9} unit="W" icon="👣" />
          <LiveSensor title="Гидро-давление" value={1.2} unit="kW" icon="💧" />
        </div>
      </div>

      <PerformanceChart />
    </main>
  );
}