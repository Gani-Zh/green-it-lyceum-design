export default function EcoRating() {
  const leaderboard = [
    { rank: 1, name: "10 «А» класс", saved: 320, icon: "🏆" },
    { rank: 2, name: "9 «Б» класс", saved: 280, icon: "🥈" },
    { rank: 3, name: "11 «В» класс", saved: 215, icon: "🥉" },
    { rank: 4, name: "8 «Г» класс", saved: 190, icon: "💧" },
  ];

  return (
    <div className="bg-emerald-50/80 backdrop-blur-md rounded-[1rem] p-6 shadow-sm border border-emerald-200 w-full h-full">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">🌱</span>
        <h2 className="text-xl font-bold text-emerald-900 font-serif">
          Рейтинг Эко-классов
        </h2>
      </div>
      
      <p className="text-sm text-emerald-700 font-sans mb-5">
        Геймификация водосбережения: классы соревнуются за звание самого экологичного коллектива лицея.
      </p>

      <div className="space-y-3">
        {leaderboard.map((item) => (
          <div key={item.rank} className="flex items-center justify-between p-3 bg-white/60 rounded-lg border border-emerald-100 hover:bg-emerald-100/50 transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-xl w-6 text-center">{item.icon}</span>
              <span className="font-bold text-gray-800 text-sm md:text-base">{item.name}</span>
            </div>
            <div className="text-xs md:text-sm font-bold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full shadow-sm">
              Сэкономлено: {item.saved} л
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}