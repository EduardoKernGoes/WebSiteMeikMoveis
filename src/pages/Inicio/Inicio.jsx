import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Factory, Ruler, MapPin, Wrench, Hammer, ChevronLeft, ChevronRight } from 'lucide-react'
import Foto from '../../components/Foto/Foto'
import { PROJETOS, wa } from '../../data/dados'
import './Inicio.css'

const DIFERENCIAIS = [
  [Factory, 'Fabricação própria', 'Toda peça nasce na nossa fábrica, com controle de cada etapa.'],
  [Ruler, 'Projeto sob medida', 'Desenhado para o seu espaço, do closet ao escritório inteiro.'],
  [MapPin, 'Atendimento presencial', 'Loja e fábrica na Ponta Grossa, na Zona Sul de Porto Alegre.'],
  [Hammer, 'Montagem técnica', 'Equipe própria instala com precisão e deixa tudo funcionando.'],
  [Wrench, 'Assistência e manutenção', 'Ajustes e reparos para quem já tem móveis Meik.'],
]
const DESTAQUES = PROJETOS.filter((p) => ['cozinha-ponta-grossa', 'suite-master', 'home-theater', 'escritorio-corporativo', 'closet-walk-in'].includes(p.id))

export default function Inicio() {
  const [i, setI] = useState(0)
  const p = DESTAQUES[i]
  const ir = (d) => setI((i + d + DESTAQUES.length) % DESTAQUES.length)

  return (
    <>
      <section className="hero">
        <div className="container hero-i">
          <div>
            <h1>Móveis sob medida, feitos à mão desde 1991.</h1>
            <p className="lead">Ambientes residenciais e corporativos de alto padrão em Porto Alegre e região, com fabricação própria, lâmina natural de madeira e precisão milimétrica.</p>
            <div className="acoes">
              <Link to="/orcamento" className="btn btn-bronze">Solicitar Orçamento</Link>
              <a className="btn btn-linha" target="_blank" rel="noreferrer"
                 href={wa('Olá! Quero falar com a Meik Móveis.')}>
                Falar via WhatsApp
              </a>
            </div>
          </div>
          <div className="tabua" aria-hidden="true"><span>Porto Alegre<br />desde 1991</span></div>
        </div>
      </section>

      <section className="secao container" aria-labelledby="t-galeria">
        <div className="secao-topo">
          <h2 id="t-galeria">Ambientes que já entregamos</h2>
          <div className="setas">
            <button onClick={() => ir(-1)} aria-label="Projeto anterior"><ChevronLeft /></button>
            <button onClick={() => ir(1)} aria-label="Próximo projeto"><ChevronRight /></button>
          </div>
        </div>
        <div className="destaque" aria-live="polite">
          <Foto projeto={p} alto={420} />
          <div className="destaque-txt">
            <p className="meta">{p.categoria}</p>
            <h3>{p.titulo}</h3>
            <p>{p.descricao}</p>
            <Link to="/portfolio" className="link-sub">Ver portfólio completo</Link>
          </div>
        </div>
      </section>

      <section className="secao faixa" aria-labelledby="t-dif">
        <div className="container">
          <h2 id="t-dif">Do desenho à montagem, tudo sob o mesmo teto</h2>
          <ul className="dif-grid lista-limpa">
            {DIFERENCIAIS.map(([Icone, t, d]) => (
              <li key={t}><Icone size={22} aria-hidden="true" /><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="secao container corp" aria-labelledby="t-corp">
        <div>
          <h2 id="t-corp">Projetos corporativos sem margem para erro</h2>
          <p className="lead">Escritórios, recepções, salas de reunião e espaços comerciais pedem cronograma, repetição exata e acabamento impecável. Atendemos grandes empresas com planejamento por etapas, para que a operação não pare.</p>
          <Link to="/orcamento" className="btn btn-grafite">Falar sobre um projeto corporativo</Link>
        </div>
        <Foto projeto={PROJETOS.find((x) => x.id === 'escritorio-corporativo')} alto={360} />
      </section>

      <section className="cta-final">
        <div className="container">
          <h2>Vamos começar o briefing do seu ambiente?</h2>
          <p>Conte o que você imagina. Nossa equipe retorna para marcar a medição.</p>
          <div className="acoes centro">
            <Link to="/orcamento" className="btn btn-bronze">Iniciar briefing</Link>
            <a className="btn btn-linha-clara" target="_blank" rel="noreferrer" href={wa('Olá! Gostaria de falar com a equipe da Meik Móveis.')}>Falar com a equipe</a>
          </div>
        </div>
      </section>
    </>
  )
}
