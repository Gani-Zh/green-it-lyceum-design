"use client";
import Image from "next/image";
import LiveSensor from "../../components/LiveSensor";
import WaterChart from "../../components/WaterChart";
import LeakAlerts from "../../components/LeakAlerts";
import EcoRating from "../../components/EcoRating";
import { useMqttData } from "../../components/useMqttData";

export default function AquaPage() {
  const mqtt = useMqttData();

  return (
    <main className="p-6 md:p-10 space-y-8 animate-fade-in flex-1">
      
      <div>
        <h1 className="text-3xl font-bold text-primary font-serif">Aqua-Analytics</h1>
        <p className="text-sm text-gray-600 mt-2 font-sans">
          Интеллектуальный мониторинг водных ресурсов лицея (Спецификация TimescaleDB)
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        
        {/* Блок с фотографией школы */}
        <div className="bg-white/70 backdrop-blur-md rounded-[1rem] p-4 shadow-sm border border-white/50 w-full lg:w-1/3">
          <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4">
            <Image
              src="/it-lyceum.jpeg" 
              alt="IT-Lyceum Aktau"
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
          <h2 className="text-lg font-bold text-primary font-serif">IT-Lyceum Aktau</h2>
          <p className="text-sm text-gray-600 mt-2">
            Локальный узел системы. Анализ потребления воды и гидро-рекуперации в реальном времени.
          </p>
        </div>

        {/* Водные сенсоры привязанные к хуку */}
        <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <LiveSensor title="Потребление воды" value={mqtt.waterConsumption} unit="м³/ч" icon="💧" />
          <LiveSensor title="Потери в трубах" value={mqtt.waterLoss} unit="м³/ч" icon="⚠️" />
          <LiveSensor title="Рекуперация" value={mqtt.hydroWatts} unit="W" icon="🔄" />
        </div>

      </div>

      <WaterChart />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LeakAlerts />
        <EcoRating />
      </div>

    </main>
  );
}