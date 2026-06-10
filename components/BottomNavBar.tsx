import { Home, Activity, Settings } from "lucide-react";
import Link from "next/link"; // Подключаем умные ссылки Next.js

export default function BottomNavBar() {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-surface border-t border-surface-variant md:hidden flex justify-around items-center p-3 z-50">
      
      {/* Ссылка на главную страницу (Дашборд) */}
      <Link href="/" className="flex flex-col items-center text-primary">
        <Home size={24} />
        <span className="text-[10px] font-sans mt-1 font-semibold">Дашборд</span>
      </Link>

      {/* Ссылка на новую страницу аналитики шагов */}
      <Link href="/kinetic" className="flex flex-col items-center text-outline hover:text-primary transition-colors">
        <Activity size={24} />
        <span className="text-[10px] font-sans mt-1 font-medium">Шаги</span>
      </Link>

      {/* Ссылка на будущую страницу настроек */}
      <Link href="/settings" className="flex flex-col items-center text-outline hover:text-primary transition-colors">
        <Settings size={24} />
        <span className="text-[10px] font-sans mt-1 font-medium">Управление</span>
      </Link>

    </nav>
  );
}