"use client"; // Обязательно для интерактивных кнопок
import { useState } from "react";

export default function SettingsPage() {
  // Создаем "память" для каждой кнопки (true - включено, false - выключено)
  const [autoBlock, setAutoBlock] = useState(true);
  const [ecoMode, setEcoMode] = useState(true);
  const [telegram, setTelegram] = useState(true);

  return (
    <main className="p-6 md:p-10 space-y-8 animate-fade-in flex-1">
      <div>
        <h1 className="text-3xl font-bold text-primary font-serif">Управление системой</h1>
        <p className="text-sm text-gray-600 mt-2 font-sans">
          Центр контроля IoT-клапанами и настройка уведомлений лицея
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        
        {/* Карточка 1: Экстренное перекрытие */}
        <div className="bg-white/70 backdrop-blur-md rounded-[1rem] p-6 shadow-sm border border-red-100 flex items-center justify-between transition-transform hover:-translate-y-1">
          <div>
            <h3 className="font-bold text-gray-800">Авто-перекрытие при утечке</h3>
            <p className="text-xs text-gray-500 mt-1">Блокирует стояк при обнаружении аномалий давления</p>
          </div>
          {/* Интерактивный тумблер */}
          <div 
            onClick={() => setAutoBlock(!autoBlock)}
            className={`w-12 h-6 rounded-full flex items-center p-1 shadow-inner cursor-pointer transition-colors duration-300 ${autoBlock ? 'bg-emerald-500' : 'bg-gray-300'}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${autoBlock ? 'translate-x-6' : 'translate-x-0'}`}></div>
          </div>
        </div>

        {/* Карточка 2: Ночной режим */}
        <div className="bg-white/70 backdrop-blur-md rounded-[1rem] p-6 shadow-sm border border-white/50 flex items-center justify-between transition-transform hover:-translate-y-1">
          <div>
            <h3 className="font-bold text-gray-800">Ночной Эко-режим</h3>
            <p className="text-xs text-gray-500 mt-1">Снижение напора в трубах с 20:00 до 07:00</p>
          </div>
          <div 
            onClick={() => setEcoMode(!ecoMode)}
            className={`w-12 h-6 rounded-full flex items-center p-1 shadow-inner cursor-pointer transition-colors duration-300 ${ecoMode ? 'bg-emerald-500' : 'bg-gray-300'}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${ecoMode ? 'translate-x-6' : 'translate-x-0'}`}></div>
          </div>
        </div>

        {/* Карточка 3: Telegram уведомления */}
        <div className="bg-white/70 backdrop-blur-md rounded-[1rem] p-6 shadow-sm border border-white/50 flex items-center justify-between transition-transform hover:-translate-y-1">
          <div>
            <h3 className="font-bold text-gray-800">Telegram-бот для завхоза</h3>
            <p className="text-xs text-gray-500 mt-1">Мгновенные оповещения о холостом расходе воды</p>
          </div>
          <div 
            onClick={() => setTelegram(!telegram)}
            className={`w-12 h-6 rounded-full flex items-center p-1 shadow-inner cursor-pointer transition-colors duration-300 ${telegram ? 'bg-emerald-500' : 'bg-gray-300'}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-300 ${telegram ? 'translate-x-6' : 'translate-x-0'}`}></div>
          </div>
        </div>

      </div>
    </main>
  );
}