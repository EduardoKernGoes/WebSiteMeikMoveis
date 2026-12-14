import { Link } from 'react-router-dom'

export default function NaoEncontrada() {
  return (
    <div className="container pagina estreita">
      <h1>Página não encontrada</h1>
      <p className="lead">O endereço pode ter mudado ou estar incorreto.</p>
      <Link to="/" className="btn btn-bronze">Voltar ao início</Link>
    </div>
  )
}
