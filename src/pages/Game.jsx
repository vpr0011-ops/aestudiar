import { useAuthStore } from '../store/authStore';

export const Game = () => {
  const logout = useAuthStore((state) => state.logout);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white">
      <h1 className="text-4xl font-bold mb-4 text-emerald-400">Pantalla del Juego / Pomodoro</h1>
      <p className="mb-8 text-slate-300">¡A trabajar duro y jugar duro!</p>
      
      {/* Aquí irá tu lógica del timer y el canvas del juego */}
      <div className="w-64 h-64 bg-slate-800 rounded-full flex items-center justify-center border-4 border-emerald-500 mb-8 shadow-[0_0_15px_rgba(16,185,129,0.5)]">
        <span className="text-5xl font-mono">25:00</span>
      </div>

      <button 
        onClick={logout}
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
      >
        Cerrar Sesión
      </button>
    </div>
  );
};