"use client";
import { useState, useEffect } from "react";

export function useMqttData() {
  // Начальные базовые значения
  const [data, setData] = useState({
    solar: 4.50,
    wind: 2.14,
    steps: 84.90,
    hydroPressure: 1.20,
    waterConsumption: 1.20, // м3/ч базовое
    waterLoss: 0.05,
    hydroWatts: 45
  });

  useEffect(() => {
    // Имитируем Mosquitto MQTT брокер, который шлет микропакеты каждые 4 секунды
    const interval = setInterval(() => {
      setData(prev => {
        // Небольшие реалистичные колебания (+/- пару процентов)
        const solarChange = (Math.random() - 0.5) * 0.1;
        const windChange = (Math.random() - 0.5) * 0.08;
        const stepsChange = Math.random() > 0.7 ? (Math.random() * 5) : (Math.random() - 0.5) * 0.5;
        
        // Водный блок
        const waterChange = (Math.random() - 0.5) * 0.05;
        // Потери растут, если потребление аномально высокое
        const currentConsumption = Math.max(0.8, prev.waterConsumption + waterChange);
        const currentLoss = currentConsumption > 1.35 ? 0.18 : 0.05; 

        return {
          solar: Math.max(0, Number((prev.solar + solarChange).toFixed(2))),
          wind: Math.max(0, Number((prev.wind + windChange).toFixed(2))),
          steps: Math.max(0, Number((prev.steps + stepsChange).toFixed(2))),
          hydroPressure: Math.max(0.5, Number((1.2 + (Math.random() - 0.5) * 0.04).toFixed(2))),
          waterConsumption: Number(currentConsumption.toFixed(2)),
          waterLoss: Number(currentLoss.toFixed(2)),
          hydroWatts: currentConsumption > 1.35 ? Math.floor(55 + Math.random() * 5) : Math.floor(42 + Math.random() * 4)
        };
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return data;
}