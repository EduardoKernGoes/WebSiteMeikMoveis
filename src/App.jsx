import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout/Layout'
import Inicio from './pages/Inicio/Inicio'
import Portfolio from './pages/Portfolio/Portfolio'
import Sobre from './pages/Sobre/Sobre'
import Orcamento from './pages/Orcamento/Orcamento'
import Painel from './pages/Painel/Painel'
import Contato from './pages/Contato/Contato'
import NaoEncontrada from './pages/NaoEncontrada/NaoEncontrada'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Inicio />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="orcamento" element={<Orcamento />} />
            <Route path="painel" element={<Painel />} />
            <Route path="contato" element={<Contato />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
