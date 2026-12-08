import { createContext, useContext, useEffect, useState } from 'react'

const Ctx = createContext(null)
export const useApp = () => useContext(Ctx)

const CHAVE = 'meik:leads'
export const STATUS = ['Novo', 'Em contato', 'Medição agendada', 'Proposta enviada', 'Fechado', 'Perdido']

const lerLeads = () => {
  try { return JSON.parse(localStorage.getItem(CHAVE)) || [] } catch { return [] }
}

export function AppProvider({ children }) {
  const [leads, setLeads] = useState(lerLeads)
  const [referencia, setReferencia] = useState(null) // projeto escolhido no portfólio

  useEffect(() => {
    try { localStorage.setItem(CHAVE, JSON.stringify(leads)) } catch { /* armazenamento indisponível */ }
  }, [leads])

  const adicionarLead = (dados) => {
    const agora = new Date()
    const sufixo = Math.random().toString(36).slice(2, 6).toUpperCase()
    const protocolo = `MEIK-${agora.toISOString().slice(2, 10).replace(/-/g, '')}-${sufixo}`
    const lead = { ...dados, protocolo, status: 'Novo', criadoEm: agora.toISOString() }
    setLeads((l) => [lead, ...l])
    return lead
  }
  const atualizarStatus = (protocolo, status) =>
    setLeads((l) => l.map((x) => (x.protocolo === protocolo ? { ...x, status } : x)))

  return (
    <Ctx.Provider value={{ leads, adicionarLead, atualizarStatus, referencia, setReferencia }}>
      {children}
    </Ctx.Provider>
  )
}
