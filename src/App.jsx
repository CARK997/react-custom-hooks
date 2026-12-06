import { useState } from 'react';

import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import Home from './pages/Home/Home';

import './App.css';

function App() {
  const [paginaAtiva, setPaginaAtiva] = useState('overview');

  return (
    <div className="App">
      <Header />

      <div className="app-container">
        <Sidebar
          paginaAtiva={paginaAtiva}
          setPaginaAtiva={setPaginaAtiva}
        />

        <main className="main-content">
          <Home paginaAtiva={paginaAtiva} />
        </main>
      </div>
    </div>
  );
}

export default App;
