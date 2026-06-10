export default function LeakAlerts() {
  return (
    // Используем красноватый оттенок фона для привлечения внимания
    <div className="bg-red-50/80 backdrop-blur-md rounded-[1rem] p-6 shadow-sm border border-red-200 w-full">
      
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl animate-pulse">🚨</span>
        <h2 className="text-xl font-bold text-red-900 font-serif">
          Мониторинг аномалий и утечек
        </h2>
      </div>

      <p className="text-sm text-red-700 font-sans mb-5">
        Система автоматически анализирует давление в трубах и выявляет нетипичный расход воды.
      </p>

      <div className="space-y-4">
        
        {/* Карточка критической ошибки */}
        <div className="flex items-start gap-4 p-4 bg-white/70 rounded-lg border border-red-100 shadow-sm transition-transform hover:-translate-y-1">
          <div className="mt-1 text-red-500 text-xl">⚠️</div>
          <div>
            <h3 className="font-bold text-red-900 text-sm">Подозрение на утечку (Корпус Б)</h3>
            <p className="text-xs text-red-800 mt-1">
              Резкое падение давления водоснабжения на 2 этаже. Возможен прорыв трубы или незакрытый кран. Потеря: <span className="font-bold">~15 л/мин</span>.
            </p>
          </div>
          <div className="ml-auto text-xs font-bold text-red-600 bg-red-100 px-2 py-1 rounded-full whitespace-nowrap">
            Сейчас
          </div>
        </div>

        {/* Карточка неэффективного использования */}
        <div className="flex items-start gap-4 p-4 bg-white/70 rounded-lg border border-orange-100 shadow-sm transition-transform hover:-translate-y-1">
          <div className="mt-1 text-orange-500 text-xl">💧</div>
          <div>
            <h3 className="font-bold text-orange-900 text-sm">Холостой расход (Столовая)</h3>
            <p className="text-xs text-orange-800 mt-1">
              Раковина №3 используется непрерывно более 20 минут. Рекомендуется проверка сотрудником или автоматическое перекрытие клапана.
            </p>
          </div>
          <div className="ml-auto text-xs font-bold text-orange-600 bg-orange-100 px-2 py-1 rounded-full whitespace-nowrap">
            10 мин назад
          </div>
        </div>

      </div>
    </div>
  );
}