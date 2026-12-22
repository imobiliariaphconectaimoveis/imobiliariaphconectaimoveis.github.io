/* DADOS DO SITE - Imobiliária PH Conecta Imóveis
   É só aqui que se troca preço, imóvel, vídeo e depoimento.

   Depoimentos: só reais e com autorização da pessoa. Guarde o arquivo na pasta "depoimentos".
   { tipo: 'foto',  nome: 'Nome', cidade: 'Cidade', texto: 'O que a pessoa disse', arquivo: 'depoimentos/nome.jpg' }
   { tipo: 'video', nome: 'Nome', cidade: 'Cidade', texto: 'Resumo', arquivo: 'depoimentos/nome.mp4' }
   { tipo: 'audio', nome: 'Nome', cidade: 'Cidade', texto: 'Resumo', arquivo: 'depoimentos/nome.mp3' } */
window.PH = {
  whatsapp: '5563984659005',
  instagram: 'https://www.instagram.com/imobiliaria_ph_conecta_imoveis/',
  imoveis: [
    { id: 'chacara-palmas', cod: 'PH-10', tipo: 'rural', nome: 'Chácara pronta para morar', onde: 'A 37 km de Palmas, sentido Aparecida do Rio Negro', valor: 'R$ 500 mil', num: 500000,
      resumo: '10 hectares, 3 quartos, córrego', fotos: ['cha-estrada', 'cha-pasto', 'cha-casa'], insta: 'reel/Dg20nk0ilbH/',
      itens: ['10 hectares', 'Casa pronta com 3 quartos', 'Energia elétrica e internet Starlink', 'Córrego com água o ano inteiro', 'Pastagem formada, cerca elétrica e curral', 'Capineira e área cultivada'] },
    { id: 'casa-sustentavel', cod: 'PH-02', tipo: 'casa', nome: 'Casa sustentável com piscina', onde: 'Porto Nacional', valor: 'R$ 500 mil', num: 500000,
      resumo: 'Piscina, energia solar, 2 kitnets', fotos: ['sus-piscina', 'sus-piscina3', 'sus-gourmet', 'sus-cozinha'], video: 'reel-casa', insta: 'reel/DgvjJdVvQge/',
      itens: ['Piscina em L e espaço gourmet', 'Casa principal com 3 quartos, sendo 1 suíte', 'Mais uma casa de 2 quartos e 2 kitnets no lote', 'Garagem para 3 carros', 'Lote de 12 x 55 m, 660 m²', 'Energia solar e poço artesiano', 'R$ 550 mil com a mobília', 'Estuda permuta'] },
    { id: 'casa-nova', cod: 'PH-01', tipo: 'casa', nome: 'Casa nova para sair do aluguel', onde: 'Jardim Novo Aeroporto, Porto Nacional', valor: 'A partir de R$ 190 mil', num: 190000,
      resumo: '2 ou 3 quartos, terreno 10 x 25 m', fotos: ['nova-corredor', 'nova-sala', 'nova-pia', 'nova-quarto2'], video: 'reel-checklist', insta: 'p/DgsMvHbJUaM/',
      itens: ['2 quartos por R$ 190 mil', '3 quartos por R$ 230 mil', 'Terreno de 10 x 25 m', 'Financiamento sujeito à análise do banco'] },
    { id: 'fazenda-ipueiras', cod: 'PH-09', tipo: 'rural', nome: 'Fazenda pronta com piscina', onde: 'Ipueiras, Tocantins', valor: 'R$ 2.028.000', num: 2028000,
      resumo: '16,9 alqueires, sede com 3 quartos', fotos: ['ip-piscina', 'ip-pasto', 'ip-lago', 'ip-vista'], insta: 'reel/Dg29Ko7ifXq/',
      itens: ['16,9 alqueires, cerca de 81,8 hectares', '11 alqueires formados e divididos em piquetes', 'Casa sede com 3 quartos, sendo 1 suíte', 'Curral e galinheiro', 'Aceita parte em permuta'] },
    { id: 'fazenda-jalapao', cod: 'PH-07', tipo: 'rural', nome: 'Fazenda às margens do Rio Novo', onde: 'Mateiros, Jalapão', valor: 'R$ 10,8 milhões', num: 10800000,
      resumo: '540 alqueires, frente para o rio', fotos: ['jal-rio'], video: 'reel-conta', insta: 'reel/DgyLJEmCxbg/',
      itens: ['540 alqueires, cerca de 2.614 hectares', 'R$ 9,72 milhões à vista', 'Perfil para ecoturismo, hotelaria e preservação', 'Projetos ambientais sujeitos a estudo técnico', 'Analisa propostas'] },
    { id: 'galpao', cod: 'PH-04', tipo: 'comercial', nome: 'Galpão de 440 m²', onde: 'Saída para Palmas, Porto Nacional', valor: 'R$ 800 mil', num: 800000, ate: '2026-12-30', depois: 'Consulte o valor',
      resumo: 'Venda ou aluguel por R$ 3.500', fotos: ['gal-frente', 'gal-dentro'], aluga: 1, insta: 'reel/DgqWaNjzS7o/',
      itens: ['10,5 x 40 m', 'Dois escritórios', 'Também para alugar: R$ 3.500 por mês'] },
    { id: 'esquina', cod: 'PH-05', tipo: 'lote', tambem: 'comercial', nome: 'Esquina comercial de dupla frente', onde: 'Av. Gabriel José de Almeida com Av. Presidente Kennedy, Setor Aeroporto, Porto Nacional', valor: 'R$ 800 mil', num: 800000,
      resumo: '2 lotes juntos, 1.280 m²', fotos: ['esq-lotes', 'esq-vista'], video: 'reel-esquina', insta: 'reel/DgaZzXlivcj/',
      itens: ['Lotes de 17 x 40 m e 15 x 40 m', 'Vendidos em conjunto', 'Acesso pela TO-050 e ligação com o anel viário', 'Perto da futura sede da Prefeitura', 'Prédios do vídeo são simulação', 'Vista aérea: Google Earth, com marcação'] },
    { id: 'gorgulho', cod: 'PH-08', tipo: 'rural', tambem: 'lote', nome: 'Chácaras Gorgulho V', onde: 'TO-255, a 6,2 km do Auto Posto Visão, Porto Nacional', valor: 'R$ 1,5 milhão', num: 1500000,
      resumo: 'Área inteira, 46 lotes em projeto', fotos: ['capa-gorgulho'], insta: 'reel/Dg-JgtSilI-/',
      itens: ['78.684 m² vendidos em bloco', '46 lotes em projeto, sem venda avulsa', 'Lago a menos de 2 km', 'Matrícula 15.931 e levantamento georreferenciado', 'Ruas e casas do vídeo são simulação'] },
    { id: 'buriti-garden', cod: 'PH-11', tipo: 'lote', nome: 'Lotes no Buriti Garden Prime', onde: 'Palmas, Tocantins', valor: 'R$ 285 mil cada', num: 285000,
      resumo: '2 lotes de 251 m², lado a lado', fotos: ['capa-buriti'], insta: 'reel/DeAMgvgiLYp/',
      itens: ['Lote quitado por R$ 285 mil', 'Ou R$ 74.900 de ágio e 146 parcelas de R$ 1.329', 'Piscina, academia e quadra', 'Pista de cooper e parque infantil', 'Segurança 24 horas', 'Confirme a disponibilidade'] },
    { id: 'casa-guachpe', cod: 'PH-13', tipo: 'casa', nome: 'Casa segura para alugar', onde: 'Setor Guachpé, ao lado da OAB, Porto Nacional', valor: 'R$ 1.500 por mês', num: 1e12, aluga: 1,
      resumo: 'Aluguel, 3 quartos, sendo 1 suíte', fotos: ['capa-guachpe'], insta: 'reel/DeItdYLRjiH/',
      itens: ['Ar-condicionado nos quartos', 'Móveis planejados', 'Câmeras e cerca elétrica', 'Garagem com portão elétrico', 'Água de poço', 'Confirme a disponibilidade'] },
    { id: 'kitnet', cod: 'PH-12', tipo: 'casa', nome: 'Kitnet para alugar', onde: 'Porto Nacional', valor: 'R$ 750 por mês', num: 1e12, aluga: 1,
      resumo: 'Aluguel, quarto, sala e varanda', fotos: ['capa-kitnet'], insta: 'reel/DgAmf_RCux8/',
      itens: ['Quarto e sala', 'Cozinha com balcão americano', 'Lavanderia e área de serviço', 'Varanda coberta', 'Uma unidade anunciada', 'Confirme a disponibilidade'] }
  ],
  depoimentos: []
};
