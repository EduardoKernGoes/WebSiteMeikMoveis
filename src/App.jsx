import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'
import Portfolio from './pages/Portfolio'
import Sobre from './pages/Sobre'
import Orcamento from './pages/Orcamento'
import Painel from './pages/Painel'
import Contato from './pages/Contato'
import NaoEncontrada from './pages/NaoEncontrada'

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
