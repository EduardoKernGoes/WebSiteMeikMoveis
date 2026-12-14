import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail, MessageCircle } from 'lucide-react'
import { UNIDADE, TELEFONES, EMAIL, wa } from '../../data/dados'
import './Layout.css'

const LINKS = [
  ['/', 'Início'], ['/portfolio', 'Portfólio'], ['/sobre', 'A Empresa'], ['/contato', 'Localização e Contato'],
]

export default function Layout() {
  const [aberto, setAberto] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => { setAberto(false); window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      <a className="pular" href="#conteudo">Pular para o conteúdo</a>
      <header className="cabecalho">
        <div className="container cabecalho-i">
          <Link to="/" className="marca" aria-label="Meik Móveis, página inicial">
            Meik <span>Móveis</span>
          </Link>
          <nav className={`nav ${aberto ? 'aberto' : ''}`} aria-label="Principal">
            {LINKS.map(([to, nome]) => (
              <NavLink key={to} to={to} end={to === '/'}>{nome}</NavLink>
            ))}
            <a className="seletor" href={wa('Olá, Meik Móveis! Gostaria de atendimento.')} target="_blank" rel="noreferrer">
              <MessageCircle size={15} aria-hidden="true" /> WhatsApp
            </a>
            <Link to="/orcamento" className="btn btn-bronze">Solicitar Orçamento</Link>
          </nav>
          <button className="menu-btn" onClick={() => setAberto(!aberto)} aria-expanded={aberto} aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}>
            {aberto ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="conteudo"><Outlet /></main>

      <footer className="rodape">
        <div className="container rodape-grid">
          <div>
            <p className="marca marca-clara">Meik <span>Móveis</span></p>
            <p>Marcenaria sob medida em Porto Alegre desde 1991. Fabricação própria, acabamentos nobres e projetos para residências e empresas exigentes.</p>
          </div>
          <div>
            <h3>{UNIDADE.papel} · {UNIDADE.id}</h3>
            <p>{UNIDADE.endereco}<br />{UNIDADE.bairro}, {UNIDADE.cidade}</p>
            <p>{UNIDADE.horario}</p>
          </div>
          <div>
            <h3>Fale conosco</h3>
            <ul className="lista-limpa">
              {TELEFONES.map((t) => <li key={t}><Phone size={14} aria-hidden="true" /> {t}</li>)}
              <li><MessageCircle size={14} aria-hidden="true" /> <a href={wa('Olá, Meik Móveis! Gostaria de atendimento.')} target="_blank" rel="noreferrer">WhatsApp</a></li>
              <li><Mail size={14} aria-hidden="true" /> <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            </ul>
            <ul className="lista-limpa links-rapidos">
              {LINKS.map(([to, nome]) => <li key={to}><Link to={to}>{nome}</Link></li>)}
              <li><Link to="/painel">Painel de leads (demonstração)</Link></li>
            </ul>
          </div>
        </div>
        <p className="container direitos">© {new Date().getFullYear()} Meik Artezanato de Móveis Ltda. Todos os direitos reservados.</p>
      </footer>
    </>
  )
}
