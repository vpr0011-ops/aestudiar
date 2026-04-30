import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { supabase } from '../supabaseClient';
import { useNavigate } from 'react-router-dom';

export const Game = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  // Estado local para los datos del perfil
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!user) return;
      
      const { data, error } = await supabase
        .from('profiles')
        .select('coins, inventory, equipped')
        .eq('id', user.id)
        .single();

      if (!error) setProfile(data);
    };

    fetchProfile();
  }, [user]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen p-8 bg-slate-900 text-white flex flex-col items-center gap-6">
      
      {/* 1. SECCIÓN DE MONEDAS */}
      <div className="bg-yellow-500/20 border-2 border-yellow-500 p-4 rounded-2xl flex items-center gap-3">
        <span className="text-2xl text-yellow-500">💰</span>
        <p className="text-xl font-black">Monedas: {profile?.coins || 0}</p>
      </div>

      {/* 2. PERSONAJE Y EQUIPADO */}
      <div className="bg-slate-800 p-6 rounded-3xl border-2 border-emerald-500 w-full max-w-sm text-center">
        <h2 className="text-emerald-400 font-bold mb-2">PERSONAJE</h2>
        <p className="text-2xl font-mono">Índice equipado: {profile?.equipped ?? 0}</p>
      </div>

      {/* 3. INVENTARIO (LISTADO) */}
      <div className="w-full max-w-md bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
        <h3 className="text-lg font-bold mb-4 border-b border-slate-700 pb-2">Inventario de Vestimentas</h3>
        <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-2">
          {profile?.inventory?.map((disponible, index) => (
            <div 
              key={index}
              className={`flex justify-between p-2 rounded-lg text-sm ${index === profile.equipped ? 'bg-emerald-500/20 border border-emerald-500' : 'bg-slate-700'}`}
            >
              <span>Item {index}</span>
              <span className={disponible ? "text-emerald-400 font-bold" : "text-slate-500"}>
                {disponible ? "Disponible" : "No disponible"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button onClick={handleLogout} className="mt-8 text-red-400 hover:underline">
        Cerrar Sesión
      </button>
    </div>
  );
};