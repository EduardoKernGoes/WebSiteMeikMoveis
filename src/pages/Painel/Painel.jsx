import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp, STATUS } from '../../context/AppContext'
import './Painel.css'

export default function Painel() {
  const { leads, atualizarStatus } = useApp()
  const [st, setSt] = useState('Todos')
  const lista = leads.filter((l) => st === 'Todos' || l.status === st)

  return (
    <div className="container pagina">
      <h1>Painel de leads</h1>
      <p className="lead">Visualização de demonstração da Fase 1: os registros ficam salvos apenas neste navegador.</p>
      <div className="filtros linha">
        <label>Status<select value={st} onChange={(e) => setSt(e.target.value)}><option>Todos</option>{STATUS.map((s) => <option key={s}>{s}</option>)}</select></label>
      </div>
      {lista.length === 0 ? (
        <p className="vazio">Nenhum lead por aqui ainda. <Link className="link-sub" to="/orcamento">Registre um orçamento de teste</Link>.</p>
      ) : (
        <div className="tabela-rolagem">
          <table>
            <thead><tr><th>Protocolo</th><th>Data</th><th>Cliente</th><th>Tipo</th><th>Ambiente</th><th>Status</th></tr></thead>
            <tbody>
              {lista.map((l) => (
                <tr key={l.protocolo}>
                  <td>{l.protocolo}</td>
                  <td>{new Date(l.criadoEm).toLocaleDateString('pt-BR')}</td>
                  <td>{l.nome}<br /><small>{l.telefone}</small></td>
                  <td>{l.tipo}</td>
                  <td>{l.categoria || '-'}{l.referencia && <><br /><small>ref.: {l.referencia}</small></>}</td>
                  <td>
                    <select value={l.status} onChange={(e) => atualizarStatus(l.protocolo, e.target.value)} aria-label={`Status de ${l.protocolo}`}>
                      {STATUS.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
