import { Link } from 'react-router-dom';

export const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800">
      <h1 className="text-4xl font-bold mb-4">Pomodoro Game</h1>
      <p className="text-lg mb-8 text-gray-600">Concéntrate, juega y mejora tu productividad.</p>
      
      <Link 
        to="/login" 
        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        Iniciar Sesión para Jugar
      </Link>
    </div>
  );
};