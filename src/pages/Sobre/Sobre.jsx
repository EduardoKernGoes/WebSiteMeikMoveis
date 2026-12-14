import { Link } from 'react-router-dom'
import { UNIDADE } from '../../data/dados'
import './Sobre.css'

const ETAPAS = [
  ['Contato e briefing', 'Você conta o que precisa, por WhatsApp, telefone ou formulário. Entendemos uso, estilo e prazo.'],
  ['Medição e projeto', 'Medimos o espaço no local e desenvolvemos o projeto com materiais e acabamentos definidos com você.'],
  ['Fabricação própria', 'Cada peça é produzida na nossa fábrica, com conferência em todas as etapas.'],
  ['Entrega e montagem', 'Nossa equipe entrega, monta e ajusta no local. Depois, seguimos disponíveis para manutenção.'],
]

export default function Sobre() {
  return (
    <div className="container pagina">
      <h1>A Empresa</h1>
      <div className="duas-col">
        <p className="lead">A Meik nasceu em outubro de 1991, em Porto Alegre, como uma marcenaria artesanal. Mais de três décadas depois, mantemos o mesmo princípio: precisão técnica e relação de confiança com cada cliente, de famílias a grandes empresas.</p>
        <p>Trabalhamos com lâmina natural de madeira e MDF/MDP de alta densidade, sempre com fabricação própria. É isso que permite cumprir medidas exatas, repetir padrões em projetos corporativos e responder rápido quando um cliente precisa de assistência.</p>
      </div>

      <h2>Nossa estrutura</h2>
      <article className="bloco">
        <p className="meta">{UNIDADE.papel}</p>
        <h3>{UNIDADE.id}</h3>
        <p>{UNIDADE.endereco}<br />{UNIDADE.bairro}, {UNIDADE.cidade}</p>
        <p>{UNIDADE.foco}</p>
      </article>

      <h2>Como trabalhamos</h2>
      <ol className="etapas lista-limpa">
        {ETAPAS.map(([t, d], i) => (
          <li key={t}><span className="num">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
        ))}
      </ol>
      <Link to="/orcamento" className="btn btn-bronze">Solicitar Orçamento</Link>
    </div>
  )
}
