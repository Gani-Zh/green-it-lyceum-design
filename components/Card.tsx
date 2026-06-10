export default function Card({ children }: { children: React.ReactNode }) {
  return (
    // Добавили backdrop-blur-md для эффекта матового стекла и сделали фон полупрозрачным
    <div className="bg-white/70 backdrop-blur-md rounded-[1rem] p-6 shadow-sm border border-white/50 transition-all hover:shadow-md">
      {children}
    </div>
  );
}