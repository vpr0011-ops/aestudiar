import { useEffect } from 'react';
import { supabase } from './supabaseClient';
import { useAuthStore } from './store/authStore';

// Dentro de tu componente App:
const setUser = useAuthStore((state) => state.setUser);

useEffect(() => {
  // 1. Comprobar sesión actual al cargar
  supabase.auth.getSession().then(({ data: { session } }) => {
    setUser(session?.user ?? null);
  });

  // 2. Escuchar cambios en la sesión (login/logout en otras pestañas)
  const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
    setUser(session?.user ?? null);
  });

  return () => subscription.unsubscribe();
}, []);

function App() {

  return (
    <>
      
    </>
  )
}

export default App
