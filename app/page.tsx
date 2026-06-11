"use client";
import Image from "next/image";
import LiveSensor from "../components/LiveSensor";
import PerformanceChart from "../components/PerformanceChart";
import { useMqttData } from "../components/useMqttData";

export default function Home() {
  const mqtt = useMqttData(); // Подключаем симуляцию потока

  return (
    <main className="p-6 md:p-10 space-y-8 animate-fade-in flex-1">
      
      {/* Главный баннер со зданием школы */}
      <div className="relative w-full h-64 md:h-80 rounded-[1.5rem] overflow-hidden shadow-sm border border-white/50 flex items-end p-6 md:p-10">
        <Image
          src="/school-building.jpg"
          alt="IT-Lyceum Aktau School Building"
          fill
          className="object-cover z-0 hover:scale-105 transition-transform duration-700"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#005088]/90 via-[#005088]/30 to-transparent z-10"></div>
        
        <div className="relative z-20 text-white">
          <h1 className="text-3xl md:text-5xl font-bold font-serif mb-2">
            Green IT-Lyceum
          </h1>
          <p className="text-sm md:text-base opacity-90 font-sans max-w-2xl">
            Единый центр управления устойчивым развитием. Сводная аналитика потребления ресурсов и генерации экологически чистой энергии в реальном времени.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-primary font-serif px-2">Сводка (MQTT Stream)</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <LiveSensor title="Солнечная панель" value={mqtt.solar} unit="kW" icon="☀️" />
          <LiveSensor title="Ветрогенератор" value={mqtt.wind} unit="kW" icon="🌬️" />
          <LiveSensor title="Кинетика шагов" value={mqtt.steps} unit="W" icon="👣" />
          <LiveSensor title="Гидро-давление" value={mqtt.hydroPressure} unit="bar" icon="💧" />
        </div>
      </div>

      <PerformanceChart />
    </main>
  );
}