import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Paperclip, X, MessageCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { CATEGORIAS, PRAZOS, wa } from '../../data/dados'
import './Orcamento.css'

export default function Orcamento() {
  const { adicionarLead, referencia, setReferencia } = useApp()
  const [f, setF] = useState({
    nome: '', telefone: '', email: '', bairro: '',
    categoria: referencia?.categoria || '', prazo: PRAZOS[1], obs: '',
  })
  const [arquivos, setArquivos] = useState([])
  const [enviado, setEnviado] = useState(null)

  // Se o visitante chegou do portfólio, pré-seleciona o ambiente e anota a referência no briefing.
  useEffect(() => {
    if (referencia) setF((s) => ({ ...s, categoria: referencia.categoria }))
  }, [referencia])

  const muda = (e) => setF({ ...f, [e.target.name]: e.target.value })
  const addArquivos = (e) => { setArquivos((a) => [...a, ...Array.from(e.target.files)]); e.target.value = '' }

  const enviar = (e) => {
    e.preventDefault()
    const lead = adicionarLead({
      ...f, tipo: 'Orçamento',
      referencia: referencia ? referencia.titulo : '',
      arquivos: arquivos.map((a) => a.name), // arquivos reais exigem back-end (fase 2)
    })
    setEnviado(lead)
    setReferencia(null)
    window.scrollTo(0, 0)
  }

  if (enviado) {
    const msg = `Olá, Meik Móveis! Protocolo ${enviado.protocolo}.\nNome: ${enviado.nome}\nAmbiente: ${enviado.categoria}${enviado.referencia ? ` (ref.: ${enviado.referencia})` : ''}\nBairro/Cidade: ${enviado.bairro}\nPrazo: ${enviado.prazo}\nObservações: ${enviado.obs || '-'}`
    return (
      <div className="container pagina estreita">
        <h1>Briefing recebido</h1>
        <p className="lead">Seu protocolo é <strong className="protocolo">{enviado.protocolo}</strong>. Guarde este código para acompanhar o atendimento.</p>
        <dl className="resumo">
          <dt>Nome</dt><dd>{enviado.nome}</dd>
          <dt>Contato</dt><dd>{enviado.telefone} · {enviado.email}</dd>
          <dt>Ambiente</dt><dd>{enviado.categoria}{enviado.referencia && ` · referência: ${enviado.referencia}`}</dd>
          <dt>Bairro/Cidade</dt><dd>{enviado.bairro}</dd>
          <dt>Prazo</dt><dd>{enviado.prazo}</dd>
          <dt>Arquivos</dt><dd>{enviado.arquivos.length ? enviado.arquivos.join(', ') : 'Nenhum'}</dd>
        </dl>
        <div className="acoes">
          <a className="btn btn-bronze" href={wa(msg)} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Enviar pelo WhatsApp</a>
          <Link to="/painel" className="btn btn-linha">Ver no painel de leads</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container pagina estreita">
      <h1>Solicitar orçamento</h1>
      <p className="lead">Quanto mais detalhes, mais precisa será a nossa primeira conversa.</p>
      {referencia && (
        <p className="aviso">Referência escolhida: <strong>{referencia.titulo}</strong>{' '}
          <button type="button" className="link-sub" onClick={() => setReferencia(null)}>Remover</button></p>
      )}
      <form onSubmit={enviar} className="form">
        <label>Nome<input name="nome" value={f.nome} onChange={muda} required autoComplete="name" /></label>
        <label>Telefone / WhatsApp<input name="telefone" value={f.telefone} onChange={muda} required type="tel" autoComplete="tel" placeholder="(51) 99999-9999" /></label>
        <label>E-mail<input name="email" value={f.email} onChange={muda} required type="email" autoComplete="email" /></label>
        <label>Bairro / Cidade<input name="bairro" value={f.bairro} onChange={muda} required placeholder="Ex.: Tristeza, Porto Alegre" /></label>
        <label>Tipo de ambiente
          <select name="categoria" value={f.categoria} onChange={muda} required>
            <option value="">Selecione</option>
            {CATEGORIAS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label>Prazo estimado
          <select name="prazo" value={f.prazo} onChange={muda}>{PRAZOS.map((p) => <option key={p}>{p}</option>)}</select>
        </label>
        <label className="cheio">Observações e briefing
          <textarea name="obs" value={f.obs} onChange={muda} rows={5} placeholder="Medidas aproximadas, estilo desejado, materiais, o que não pode faltar..." />
        </label>

        <div className="cheio">
          <label className="upload"><Paperclip size={18} aria-hidden="true" /> Anexar fotos, planta baixa ou inspirações (imagem ou PDF)
            <input type="file" accept="image/*,application/pdf" multiple onChange={addArquivos} />
          </label>
          {arquivos.length > 0 && (
            <ul className="previas lista-limpa">
              {arquivos.map((a, i) => (
                <li key={a.name + i}>
                  {a.type.startsWith('image/') ? <img src={URL.createObjectURL(a)} alt="" /> : <span className="pdf">PDF</span>}
                  <span>{a.name}</span>
                  <button type="button" onClick={() => setArquivos(arquivos.filter((_, j) => j !== i))} aria-label={`Remover ${a.name}`}><X size={16} /></button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button className="btn btn-bronze cheio" type="submit">Enviar briefing</button>
      </form>
    </div>
  )
}
