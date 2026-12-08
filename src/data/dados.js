// Dados institucionais e projetos de demonstração (pt-BR)
export const WHATS = '5551984530285'
export const EMAIL = 'projetomeik@gmail.com'
export const TELEFONES = ['(51) 3246-9675', '(51) 98453-0285']
export const wa = (msg) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`

// Única unidade da Meik atualmente: loja e fábrica na Ponta Grossa. Horário provisório: confirmar com a empresa.
export const UNIDADE = {
  id: 'Ponta Grossa', papel: 'Loja e fábrica',
  endereco: 'Estrada Serraria, 3365', bairro: 'Ponta Grossa', cidade: 'Porto Alegre/RS',
  foco: 'Fábrica, administrativo, atendimento ao cliente e execução dos projetos.',
  horario: 'Segunda a sexta, das 8h às 18h',
}
export const mapaUrl = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(`${UNIDADE.endereco}, ${UNIDADE.bairro}, ${UNIDADE.cidade}`)}&output=embed`

export const CATEGORIAS = [
  'Cozinhas', 'Dormitórios', 'Closets', 'Salas e Home Theaters',
  'Banheiros', 'Escritórios e Corporativo', 'Reparos e Sob Medida',
]
export const ACABAMENTOS = [
  'Lâmina natural de madeira', 'MDF/MDP', 'Tons neutros', 'Amadeirados', 'Compacto', 'Integrado',
]
export const PRAZOS = ['Até 30 dias', '30 a 60 dias', '60 a 90 dias', 'Mais de 90 dias', 'Sem pressa']

// "tom" alimenta o placeholder visual; troque por fotos reais em /public.
export const PROJETOS = [
  { id: 'cozinha-ponta-grossa', titulo: 'Cozinha integrada em carvalho', categoria: 'Cozinhas',
    acabamentos: ['Lâmina natural de madeira', 'Amadeirados', 'Integrado'], tipologia: 'Apartamento de 180 m², Zona Sul',
    descricao: 'Ilha central em lâmina de carvalho com tampo contínuo, torre de forno embutida e portas sem puxadores, abrindo para a sala sem quebra visual.',
    materiais: 'Lâmina natural de carvalho, MDF laqueado fosco, ferragens com amortecimento', tom: ['#b08a5b', '#6d4f2f'] },
  { id: 'cozinha-compacta', titulo: 'Cozinha compacta em tons neutros', categoria: 'Cozinhas',
    acabamentos: ['MDF/MDP', 'Tons neutros', 'Compacto'], tipologia: 'Apartamento de 62 m², Zona Sul',
    descricao: 'Cada centímetro aproveitado: nichos medidos para os eletrodomésticos e aéreos até o teto, em acabamento areia e grafite.',
    materiais: 'MDP de alta densidade, laminado texturizado, bancada em quartzo', tom: ['#d9cdb8', '#8c8374'] },
  { id: 'suite-master', titulo: 'Suíte com cabeceira em lâmina', categoria: 'Dormitórios',
    acabamentos: ['Lâmina natural de madeira', 'Amadeirados'], tipologia: 'Casa em condomínio, Zona Sul',
    descricao: 'Painel ripado com iluminação embutida, criados-mudos suspensos e armário com portas de correr até o forro.',
    materiais: 'Lâmina de freijó, MDF, LED indireto', tom: ['#a07a4f', '#4f3a24'] },
  { id: 'closet-walk-in', titulo: 'Closet walk-in iluminado', categoria: 'Closets',
    acabamentos: ['MDF/MDP', 'Tons neutros', 'Integrado'], tipologia: 'Cobertura, Moinhos de Vento',
    descricao: 'Ilha de gavetas com tampo em vidro, sapateira em vitrine e gaveteiros com divisórias feitas para cada peça.',
    materiais: 'MDF de alta densidade, vidro, espelho bronze', tom: ['#e3d9c6', '#a39580'] },
  { id: 'home-theater', titulo: 'Sala com home theater embutido', categoria: 'Salas e Home Theaters',
    acabamentos: ['Lâmina natural de madeira', 'Amadeirados', 'Integrado'], tipologia: 'Residência, Ipanema',
    descricao: 'Painel em lâmina com passagem de cabos oculta, nicho acústico para caixas e rack suspenso com ventilação.',
    materiais: 'Lâmina de nogueira, painel acústico, MDF', tom: ['#7a5a3a', '#2f2a25'] },
  { id: 'banheiro-bancada', titulo: 'Banheiro com bancada em madeira', categoria: 'Banheiros',
    acabamentos: ['MDF/MDP', 'Tons neutros', 'Compacto'], tipologia: 'Apartamento de 90 m², Tristeza',
    descricao: 'Gabinete suspenso com acabamento resistente à umidade e espelheira com iluminação, feitos para o espaço enxuto.',
    materiais: 'MDF hidrófugo, laminado, ferragens inox', tom: ['#cfc6b6', '#7d7566'] },
  { id: 'escritorio-corporativo', titulo: 'Sede corporativa de 600 m²', categoria: 'Escritórios e Corporativo',
    acabamentos: ['Lâmina natural de madeira', 'Amadeirados', 'Integrado'], tipologia: 'Empresa, escritório de alto padrão',
    descricao: 'Recepção, salas de reunião e estações de trabalho com precisão milimétrica, entregues por etapas para não parar a operação.',
    materiais: 'Lâmina natural, MDP de alta densidade, vidro e metal', tom: ['#8f6e47', '#3b3329'] },
  { id: 'reparo-restauro', titulo: 'Reforma de dormitório existente', categoria: 'Reparos e Sob Medida',
    acabamentos: ['MDF/MDP', 'Tons neutros'], tipologia: 'Cliente Meik, projeto de 2012',
    descricao: 'Troca de dobradiças e corrediças, reposição de fitas de borda e retoque de acabamento: o móvel volta ao estado original.',
    materiais: 'Ferragens novas, fita de borda, verniz', tom: ['#c9bba2', '#7a6a52'] },
]
