import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { SoportePage } from './pages/SoportePage';
import { TicketsListPage } from './pages/TicketsListPage'; 

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        {/* Barra de Navegación Global con Gradiente */}
        <nav className="bg-gradient-to-r from-blue-700 to-blue-500 text-white shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              
              {/* IZQUIERDA: Logo o Nombre del Sistema */}
              <div className="flex items-center">
                <span className="font-extrabold text-2xl tracking-tight cursor-default">
                  Soporte<span className="text-blue-200">Tech</span>
                </span>
              </div>

              {/* DERECHA: Botones con Efecto Cristalino (Glassmorphism) */}
              <div className="flex space-x-4">
                <Link 
                  to="/" 
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] hover:bg-white/20 hover:scale-105 transition-all duration-300"
                >
                  Tickets
                </Link>
                <Link 
                  to="/crear" 
                  className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-white/10 backdrop-blur-md border border-white/20 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] hover:bg-white/20 hover:scale-105 transition-all duration-300"
                >
                  Nuevo Ticket
                </Link>
              </div>

            </div>
          </div>
        </nav>

        {/* Contenedor de las Páginas */}
        <main>
          <Routes>
            <Route path="/" element={<TicketsListPage />} />
            <Route path="/crear" element={<SoportePage />} />
            <Route path="/editar/:id" element={<SoportePage />} /> 
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;