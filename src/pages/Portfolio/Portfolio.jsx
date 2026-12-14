import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import Foto from '../../components/Foto/Foto'
import { useApp } from '../../context/AppContext'
import { PROJETOS, CATEGORIAS, ACABAMENTOS } from '../../data/dados'
import './Portfolio.css'

export default function Portfolio() {
  const [categoria, setCategoria] = useState('Todas')
  const [acabamentos, setAcabamentos] = useState([])
  const [aberto, setAberto] = useState(null)
  const { setReferencia } = useApp()
  const navigate = useNavigate()

  const lista = useMemo(
    () => PROJETOS.filter((p) =>
      (categoria === 'Todas' || p.categoria === categoria) &&
      acabamentos.every((a) => p.acabamentos.includes(a))),
    [categoria, acabamentos]
  )
  const alternar = (a) => setAcabamentos((l) => (l.includes(a) ? l.filter((x) => x !== a) : [...l, a]))

  useEffect(() => {
    if (!aberto) return
    const esc = (e) => e.key === 'Escape' && setAberto(null)
    document.addEventListener('keydown', esc)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [aberto])

  const querParecido = (p) => { setReferencia(p); navigate('/orcamento') }

  return (
    <div className="container pagina">
      <h1>Portfólio</h1>
      <p className="lead">Combine categoria e acabamento para encontrar referências parecidas com o que você imagina.</p>

      <div className="filtros">
        <fieldset>
          <legend>Ambiente</legend>
          {['Todas', ...CATEGORIAS].map((c) => (
            <button key={c} className={`chip ${categoria === c ? 'on' : ''}`} aria-pressed={categoria === c} onClick={() => setCategoria(c)}>{c}</button>
          ))}
        </fieldset>
        <fieldset>
          <legend>Acabamento e estilo (combine à vontade)</legend>
          {ACABAMENTOS.map((a) => (
            <button key={a} className={`chip ${acabamentos.includes(a) ? 'on' : ''}`} aria-pressed={acabamentos.includes(a)} onClick={() => alternar(a)}>{a}</button>
          ))}
        </fieldset>
      </div>

      <p className="contagem" aria-live="polite">{lista.length} {lista.length === 1 ? 'projeto' : 'projetos'}</p>
      {lista.length === 0 ? (
        <p className="vazio">Nenhum projeto com essa combinação. <button className="link-sub" onClick={() => { setCategoria('Todas'); setAcabamentos([]) }}>Limpar filtros</button></p>
      ) : (
        <ul className="grade lista-limpa">
          {lista.map((p) => (
            <li key={p.id}>
              <button className="card" onClick={() => setAberto(p)} aria-label={`Ver detalhes: ${p.titulo}`}>
                <Foto projeto={p} alto={240} />
                <span className="meta">{p.categoria}</span>
                <span className="card-t">{p.titulo}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {aberto && (
        <div className="modal-fundo" onClick={() => setAberto(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="m-t" onClick={(e) => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setAberto(null)} aria-label="Fechar"><X /></button>
            <Foto projeto={aberto} alto={360} />
            <div className="modal-c">
              <p className="meta">{aberto.categoria}</p>
              <h2 id="m-t">{aberto.titulo}</h2>
              <p>{aberto.descricao}</p>
              <dl>
                <dt>Tipologia</dt><dd>{aberto.tipologia}</dd>
                <dt>Materiais</dt><dd>{aberto.materiais}</dd>
                <dt>Estilo</dt><dd>{aberto.acabamentos.join(', ')}</dd>
              </dl>
              <button className="btn btn-bronze" onClick={() => querParecido(aberto)}>Quero um projeto parecido</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
