import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { useState } from 'react';

export const Login = () => {
  // Estado para alternar entre "login" y "register"
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      {/* Contenedor Principal (Card) */}
      <div className="w-full max-w-md bg-white border-2 border-black rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        
        {/* Tabs superiores */}
        <div className="flex border-b-2 border-black">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 font-bold text-lg transition-colors ${isLogin ? 'bg-white' : 'bg-gray-200 border-r-2 border-black'}`}
          >
            Iniciar Sesión
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 font-bold text-lg transition-colors ${!isLogin ? 'bg-white' : 'bg-gray-200 border-l-2 border-black'}`}
          >
            Registrarse
          </button>
        </div>

        {/* Contenido del Formulario */}
        <div className="p-8 flex flex-col items-center">
          <h2 className="text-3xl font-bold mb-8 italic">¡Bienvenido!</h2>

          <form className="w-full flex flex-col gap-5">
            {/* Campo: Nombre de Usuario */}
            <div className="flex flex-col gap-1">
              <label className="font-semibold ml-1">Nombre de usuario</label>
              <input 
                type="text" 
                placeholder="Juan06"
                className="w-full px-4 py-2 border-2 border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Campo: Email (Solo se muestra si es necesario o siempre según tu imagen) */}
            <div className="flex flex-col gap-1">
              <label className="font-semibold ml-1">Email</label>
              <input 
                type="email" 
                placeholder="juan@example.com"
                className="w-full px-4 py-2 border-2 border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Campo: Contraseña */}
            <div className="flex flex-col gap-1">
              <label className="font-semibold ml-1">Contraseña</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-4 py-2 border-2 border-black rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            {/* Botón de Acción */}
            <div className="mt-4 flex justify-center">
              <button 
                type="button"
                className="px-10 py-2 border-2 border-black rounded-2xl font-bold hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1"
              >
                {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};