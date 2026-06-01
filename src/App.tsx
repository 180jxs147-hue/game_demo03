import { BrowserRouter, Route, Routes } from 'react-router-dom';

import NavBar from '@/components/NavBar';
import AssetsLibrary from '@/pages/AssetsLibrary';
import Battle from '@/pages/Battle';
import Home from '@/pages/Home';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-white">
        <NavBar />
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<Battle />} path="/battle" />
          <Route element={<AssetsLibrary />} path="/assets" />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
