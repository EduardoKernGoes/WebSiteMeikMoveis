import './Foto.css'

// Placeholder visual com veio de madeira; substitua por <img> quando houver fotos reais.
export default function Foto({ projeto, alto = 280, className = '' }) {
  const [a, b] = projeto.tom
  return (
    <div
      className={`foto ${className}`}
      role="img"
      aria-label={`Imagem ilustrativa: ${projeto.titulo}`}
      style={{ height: alto, '--a': a, '--b': b }}
    />
  )
}
