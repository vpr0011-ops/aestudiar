import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { useAuthStore } from '../store/authStore';

export const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);

  // Estados para los inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();

    if (!isLogin && password !== confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }

    try {
      if (isLogin) {
        // INICIO DE SESIÓN
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        setUser(data.user);
      } else {
        // REGISTRO
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { username }, // Se guarda en user_metadata
          },
        });
        if (error) throw error;
        alert("Registro exitoso. Revisa tu email de confirmación.");
      }
      navigate('/game');
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md bg-white border-2 border-black rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
        
        {/* Tabs superiores */}
        <div className="flex border-b-2 border-black">
          <button 
            type="button"
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-4 font-bold text-lg ${isLogin ? 'bg-white' : 'bg-gray-200 border-r-2 border-black'}`}
          >
            Iniciar Sesión
          </button>
          <button 
            type="button"
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-4 font-bold text-lg ${!isLogin ? 'bg-white' : 'bg-gray-200 border-l-2 border-black'}`}
          >
            Registrarse
          </button>
        </div>

        <div className="p-8">
          <h2 className="text-3xl font-bold mb-8 italic text-center">¡Bienvenido!</h2>

          <form onSubmit={handleAuth} className="flex flex-col gap-4">
            {!isLogin && (
              <div className="flex flex-col gap-1">
                <label className="font-semibold ml-1 text-sm">Nombre de usuario</label>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-black rounded-xl"
                  required
                />
              </div>
            )}

            <div className="flex flex-col gap-1">
              <label className="font-semibold ml-1 text-sm">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border-2 border-black rounded-xl"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-semibold ml-1 text-sm">Contraseña</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border-2 border-black rounded-xl"
                required
              />
            </div>

            {!isLogin && (
              <div className="flex flex-col gap-1">
                <label className="font-semibold ml-1 text-sm">Confirmar contraseña</label>
                <input 
                  type="password" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-black rounded-xl"
                  required
                />
              </div>
            )}

            <div className="mt-6 flex justify-center">
              <button 
                type="submit"
                className="px-10 py-2 border-2 border-black rounded-2xl font-bold hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none"
              >
                {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};