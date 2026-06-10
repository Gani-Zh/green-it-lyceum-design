import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Noto_Serif, Lexend } from "next/font/google";
import "./globals.css";
// 1. Подключаем нашу панель
import BottomNavBar from "../components/BottomNavBar";

const notoSerif = Noto_Serif({
  subsets: ["latin", "cyrillic"],
  variable: "--font-noto-serif",
});

const lexend = Lexend({
  subsets: ["latin"],
  variable: "--font-lexend",
});

export const metadata: Metadata = {
  title: "Green IT-Lyceum Aktau",
  description: "Sustainable energy monitoring platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={`${notoSerif.variable} ${lexend.variable} antialiased pb-20 md:pb-0`}>
        
        {/* Верхняя шапка для компьютеров */}
        <header className="bg-primary text-on-primary p-4 shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            
            {/* Логотип теперь тоже ссылка на главную (href="/") */}
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <Image 
                src="/logo.png" 
                alt="Логотип IT-Lyceum" 
                width={40} 
                height={40} 
                className="object-contain"
              />
              <span className="font-serif text-xl font-bold">Green IT-Lyceum</span>
            </Link>
            
            {/* Меню навигации */}
            <nav className="font-sans text-sm space-x-6 hidden md:block">
              <Link href="/" className="hover:text-secondary-container transition-colors">Дашборд</Link>
              <Link href="/aqua" className="hover:text-secondary-container transition-colors font-bold">Водные ресурсы</Link>
              <Link href="/kinetic" className="hover:text-secondary-container transition-colors">Аналитика шагов</Link>
              <Link href="/settings" className="hover:text-secondary-container transition-colors">Управление</Link>
            </nav>
          </div>
        </header>

        {/* Основной контент (наши карточки) */}
        <div className="max-w-7xl mx-auto">
          {children}
        </div>

        {/* 2. Ставим нижнюю панель. Она сама спрячется на больших экранах! */}
        <BottomNavBar />

      </body>
    </html>
  );
}