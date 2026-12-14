import { useState } from 'react'
import { Copy, Check, Phone, Mail, MessageCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { UNIDADE, TELEFONES, EMAIL, wa, mapaUrl } from '../../data/dados'
import './Contato.css'

function Copiar({ texto }) {
  const [ok, setOk] = useState(false)
  const copiar = async () => {
    try { await navigator.clipboard.writeText(texto); setOk(true); setTimeout(() => setOk(false), 1800) } catch { /* sem permissão */ }
  }
  return <button className="copiar" onClick={copiar} aria-label={`Copiar ${texto}`}>{ok ? <Check size={15} /> : <Copy size={15} />}{ok ? 'Copiado' : 'Copiar'}</button>
}

export default function Contato() {
  const { adicionarLead } = useApp()
  const [f, setF] = useState({ nome: '', telefone: '', obs: '' })
  const [enviado, setEnviado] = useState(null)
  const muda = (e) => setF({ ...f, [e.target.name]: e.target.value })

  const enviar = (e) => {
    e.preventDefault()
    setEnviado(adicionarLead({ ...f, tipo: 'Assistência técnica', categoria: 'Reparos e Sob Medida', email: '', arquivos: [] }))
  }

  return (
    <div className="container pagina">
      <h1>Localização e contato</h1>
      <article className="bloco">
        <p className="meta">{UNIDADE.papel}</p>
        <h2>{UNIDADE.id}</h2>
        <p>{UNIDADE.endereco}<br />{UNIDADE.bairro}, {UNIDADE.cidade}</p>
        <p>{UNIDADE.horario}</p>
      </article>
      <iframe className="mapa" title={`Mapa: ${UNIDADE.papel} ${UNIDADE.id}`} src={mapaUrl()} loading="lazy" />

      <h2>Canais diretos</h2>
      <ul className="canais lista-limpa">
        {TELEFONES.map((t) => <li key={t}><Phone size={18} aria-hidden="true" /> <a href={`tel:+55${t.replace(/\D/g, '')}`}>{t}</a><Copiar texto={t} /></li>)}
        <li><MessageCircle size={18} aria-hidden="true" /> <a href={wa('Olá, Meik Móveis!')} target="_blank" rel="noreferrer">WhatsApp</a></li>
        <li><Mail size={18} aria-hidden="true" /> <a href={`mailto:${EMAIL}`}>{EMAIL}</a><Copiar texto={EMAIL} /></li>
      </ul>

      <section className="bloco assistencia" aria-labelledby="t-as">
        <h2 id="t-as">Assistência técnica e manutenção</h2>
        <p>Já tem móveis da Meik e precisa de ajuste, reparo ou manutenção? Descreva o que aconteceu e retornamos para agendar uma visita.</p>
        {enviado ? (
          <>
            <p className="aviso">Pedido registrado. Protocolo <strong className="protocolo">{enviado.protocolo}</strong>.</p>
            <a className="btn btn-bronze" target="_blank" rel="noreferrer"
               href={wa(`Olá! Protocolo ${enviado.protocolo} (assistência técnica). Nome: ${enviado.nome}. Problema: ${enviado.obs}`)}>
              Enviar pelo WhatsApp
            </a>
          </>
        ) : (
          <form onSubmit={enviar} className="form">
            <label>Nome<input name="nome" value={f.nome} onChange={muda} required /></label>
            <label>Telefone / WhatsApp<input name="telefone" value={f.telefone} onChange={muda} required type="tel" /></label>
            <label className="cheio">O que precisa ser ajustado ou reparado?<textarea name="obs" value={f.obs} onChange={muda} rows={4} required /></label>
            <button className="btn btn-grafite cheio" type="submit">Solicitar assistência</button>
          </form>
        )}
      </section>
    </div>
  )
}
