"use client";
import { useState, useEffect } from "react";

export default function LiveSensor({ title, value, unit, icon }: any) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    // Безопасно превращаем любое входящее значение (текст или цифру) в число
    const targetNumber = Number(value);
    
    // Если передали что-то странное, спасаем ситуацию и показываем 0
    if (isNaN(targetNumber)) {
      setDisplayValue(0);
      return;
    }

    // Анимация бегущих цифр
    let start = 0;
    const totalFrames = 30; // Скорость анимации
    const increment = targetNumber / totalFrames;

    const timer = setInterval(() => {
      start += increment;
      if (start >= targetNumber) {
        setDisplayValue(targetNumber);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <div className="bg-white/70 backdrop-blur-md rounded-[1rem] p-5 shadow-sm border border-white/50 w-full flex flex-col justify-between">
      <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2 mb-3 font-sans">
        <span className="text-lg">{icon}</span> {title}
      </h3>
      <div className="flex items-baseline gap-2 mt-auto">
        {/* Цвет цифр оставлен фирменным оранжево-коричневым */}
        <span className="text-3xl font-bold text-[#b45309] font-sans">
          {Number.isInteger(displayValue) ? displayValue : displayValue.toFixed(2)}
        </span>
        <span className="text-sm text-gray-500 font-sans">{unit}</span>
      </div>
    </div>
  );
}