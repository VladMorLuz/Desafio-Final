import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer'; 
import Inicio from './components/Inicio/Inicio';
import AcoesDaConnect from './components/AcoesDaConnect/AcoesDaConnect';
import QuemSomos from './components/QuemSomos/QuemSomos'; 
import Perfil from './components/Perfil/Perfil';

import './styles/global.scss'; 

function App() {
  return (
    <BrowserRouter>
      
      <Header />
      
      <main style={{ minHeight: '80vh' }}> 
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/acoes" element={<AcoesDaConnect />} />
          <Route path="/quem-somos" element={<QuemSomos />} />
          <Route path="/perfil" element={<Perfil />} />
        </Routes>
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;