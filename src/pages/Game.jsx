import { useAuthStore } from '../store/authStore';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

export const Game = () => {
  // Obtenemos el usuario y la función para limpiar el estado de Zustand
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = async () => {
    // 1. Cerramos sesión en Supabase
    await supabase.auth.signOut();
    // 2. Limpiamos el estado global en Zustand
    logout(); 
    // 3. Redirigimos al login
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white gap-8">
      {/* Caja de Identidad */}
      <div className="p-6 bg-slate-800 border-2 border-emerald-500 rounded-2xl shadow-[0_0_15px_rgba(16,185,129,0.2)] flex flex-col items-center gap-2">
        <p className="text-slate-400 text-sm uppercase tracking-widest font-bold">Sesión Activa</p>
        <h2 className="text-3xl font-black text-white">
          {/* Intentamos mostrar el username de los metadatos, si no, el email */}
          {user?.user_metadata?.username || user?.email}
        </h2>
      </div>

      {/* Botón de Cierre de Sesión */}
      <button 
        onClick={handleLogout}
        className="px-8 py-3 border-2 border-red-500 text-red-500 font-bold rounded-xl hover:bg-red-500 hover:text-white transition-all active:scale-95"
      >
        Cerrar Sesión
      </button>
    </div>
  );
};