/* DADOS DO SITE - Imobiliária PH Conecta Imóveis
   É só aqui que se troca preço, imóvel, vídeo, notícia e depoimento.
   O preço muda em todas as páginas assim que este arquivo é salvo.
   Imóvel NOVO ou texto novo: depois de salvar, rode "node ferramentas/gerar.mjs" para criar a página dele.

   Campos do imóvel
   capa:    arquivo em img/capas (capa do Reel, 540 x 960)
   youtube: código do vídeo no YouTube (o que vem depois de /shorts/ ou watch?v=)
   video:   arquivo mp4 em img, usado só quando não há YouTube
   status:  deixe sem, ou use 'reservado', 'vendido', 'alugado' ou 'inativo' (os três últimos saem da vitrine)

   Depoimentos: só reais e com autorização da pessoa. Guarde o arquivo na pasta "depoimentos".
   { tipo: 'foto',  nome: 'Nome', cidade: 'Cidade', texto: 'O que a pessoa disse', arquivo: 'depoimentos/nome.jpg' }
   { tipo: 'video', nome: 'Nome', cidade: 'Cidade', texto: 'Resumo', arquivo: 'depoimentos/nome.mp4' }
   { tipo: 'audio', nome: 'Nome', cidade: 'Cidade', texto: 'Resumo', arquivo: 'depoimentos/nome.mp3' } */
window.PH = {
  whatsapp: '5563984659005',
  leads: 'https://docs.google.com/forms/d/e/1FAIpQLSfBG6utYOCx4fAPQn8AIhiHBi7ZYat9QwYi2FPwn6TN20sxow/formResponse', // endereço do Formulário Google que grava os pedidos na planilha (termina em /formResponse)
  leadsCampos: {'Tipo':313538295,'Nome':157645976,'WhatsApp':2117711264,'Pedido':1515191547,'Origem':2131231431,'Página':308756608}, // código de cada pergunta do Formulário Google: Tipo, Nome, WhatsApp, Pedido, Origem, Página
  instagram: 'https://www.instagram.com/imobiliaria_ph_conecta_imoveis/',
  email: '', // escreva aqui o e-mail que deve aparecer no Contato e na Privacidade
  imoveis: [
    { id: 'chacara-palmas', cod: 'PH-10', tipo: 'rural', nome: 'Chácara pronta para morar', onde: 'A 37 km de Palmas, sentido Aparecida do Rio Negro', valor: 'R$ 500 mil', num: 500000,
      cidade: 'Aparecida do Rio Negro e região', quartos: 3, finalidade: 'venda', capa: 'chacara-palmas', youtube: 'z1Z8WGEfeQM',
      desc: 'Dez hectares com casa pronta, água de córrego e pasto formado, a 37 km de Palmas. Para quem quer morar na chácara ou já começar a criar.',
      resumo: '10 hectares, 3 quartos, córrego', fotos: ['cha-estrada', 'cha-pasto', 'cha-casa'], insta: 'reel/Dg20nk0ilbH/',
      itens: ['10 hectares', 'Casa pronta com 3 quartos', 'Energia elétrica e internet Starlink', 'Córrego com água o ano inteiro', 'Pastagem formada, cerca elétrica e curral', 'Capineira e área cultivada'] },
    { id: 'casa-sustentavel', cod: 'PH-02', tipo: 'casa', nome: 'Casa sustentável com piscina', onde: 'Porto Nacional', valor: 'R$ 500 mil', num: 500000,
      cidade: 'Porto Nacional', quartos: 3, finalidade: 'venda', capa: 'casa-sustentavel', youtube: 'qnm7MZWo9QA',
      desc: 'Casa principal com piscina, mais uma casa e duas kitnets no mesmo lote, com energia solar e poço. Serve para morar, receber a família e alugar as unidades independentes.',
      resumo: 'Piscina, energia solar, 2 kitnets', fotos: ['sus-piscina', 'sus-piscina3', 'sus-gourmet', 'sus-cozinha'], video: 'reel-casa', insta: 'reel/DgvjJdVvQge/',
      itens: ['Piscina em L e espaço gourmet', 'Casa principal com 3 quartos, sendo 1 suíte', 'Mais uma casa de 2 quartos e 2 kitnets no lote', 'Garagem para 3 carros', 'Lote de 12 x 55 m, 660 m²', 'Energia solar e poço artesiano', 'R$ 550 mil com a mobília', 'Estuda permuta'] },
    { id: 'casa-nova', cod: 'PH-01', tipo: 'casa', nome: 'Casa nova para sair do aluguel', onde: 'Jardim Novo Aeroporto, Porto Nacional', valor: 'A partir de R$ 190 mil', num: 190000,
      cidade: 'Porto Nacional', quartos: 3, finalidade: 'venda', capa: 'casa-nova',
      desc: 'Casa nova no Jardim Novo Aeroporto, com opção de 2 ou 3 quartos em terreno de 10 x 25 m. Dá para simular o financiamento antes de visitar.',
      resumo: '2 ou 3 quartos, terreno 10 x 25 m', fotos: ['nova-corredor', 'nova-sala', 'nova-pia', 'nova-quarto2'], video: 'reel-checklist', insta: 'p/DgsMvHbJUaM/',
      itens: ['2 quartos por R$ 190 mil', '3 quartos por R$ 230 mil', 'Terreno de 10 x 25 m', 'Financiamento sujeito à análise do banco'] },
    { id: 'fazenda-ipueiras', cod: 'PH-09', tipo: 'rural', nome: 'Fazenda pronta com piscina', onde: 'Ipueiras, Tocantins', valor: 'R$ 2.028.000', num: 2028000,
      cidade: 'Ipueiras', quartos: 3, finalidade: 'venda', capa: 'fazenda-ipueiras', youtube: 'OjmtK0PpoGA',
      desc: 'Fazenda formada, com sede, piscina, curral e pastos divididos em piquetes. São 16,9 alqueires em Ipueiras. O proprietário aceita parte em permuta.',
      resumo: '16,9 alqueires, sede com 3 quartos', fotos: ['ip-piscina', 'ip-pasto', 'ip-lago', 'ip-vista'], insta: 'reel/Dg29Ko7ifXq/',
      itens: ['16,9 alqueires, cerca de 81,8 hectares', '11 alqueires formados e divididos em piquetes', 'Casa sede com 3 quartos, sendo 1 suíte', 'Curral e galinheiro', 'Aceita parte em permuta'] },
    { id: 'fazenda-jalapao', cod: 'PH-07', tipo: 'rural', nome: 'Fazenda às margens do Rio Novo', onde: 'Mateiros, Jalapão', valor: 'R$ 10,8 milhões', num: 10800000,
      cidade: 'Mateiros', quartos: 0, finalidade: 'venda', capa: 'fazenda-jalapao', youtube: '_lm6VjQcc78',
      desc: 'São 540 alqueires às margens do Rio Novo, em Mateiros, no Jalapão. Área com perfil para ecoturismo, hotelaria e preservação, sempre com estudo técnico e licenças antes de qualquer projeto.',
      resumo: '540 alqueires, frente para o rio', fotos: ['jal-rio'], video: 'reel-conta', insta: 'reel/DgyLJEmCxbg/',
      itens: ['540 alqueires, cerca de 2.614 hectares', 'R$ 9,72 milhões à vista', 'Perfil para ecoturismo, hotelaria e preservação', 'Projetos ambientais sujeitos a estudo técnico', 'Analisa propostas'] },
    { id: 'galpao', cod: 'PH-04', tipo: 'comercial', nome: 'Galpão de 440 m²', onde: 'Saída para Palmas, Porto Nacional', valor: 'R$ 800 mil', num: 800000, ate: '2026-12-30', depois: 'Consulte o valor',
      cidade: 'Porto Nacional', quartos: 0, finalidade: 'venda', capa: 'galpao', youtube: 'YivnVRDZIRs',
      desc: 'Galpão de 440 m² na saída para Palmas, com portão alto e dois escritórios. Disponível para compra ou aluguel.',
      resumo: 'Venda ou aluguel por R$ 3.500', fotos: ['gal-frente', 'gal-dentro'], aluga: 1, mensal: 3500, insta: 'reel/DgqWaNjzS7o/',
      itens: ['10,5 x 40 m', 'Dois escritórios', 'Também para alugar: R$ 3.500 por mês'] },
    { id: 'esquina', cod: 'PH-05', tipo: 'lote', tambem: 'comercial', nome: 'Esquina comercial de dupla frente', onde: 'Av. Gabriel José de Almeida com Av. Presidente Kennedy, Setor Aeroporto, Porto Nacional', valor: 'R$ 800 mil', num: 800000,
      cidade: 'Porto Nacional', quartos: 0, finalidade: 'venda', capa: 'esquina', youtube: 'nJX9wIiHZVs',
      desc: 'Dois lotes de esquina, vendidos juntos, com frente para duas avenidas e ligação com o anel viário.',
      resumo: '2 lotes juntos, 1.280 m²', fotos: ['esq-lotes', 'esq-vista'], video: 'reel-esquina', insta: 'reel/DgaZzXlivcj/',
      itens: ['Lotes de 17 x 40 m e 15 x 40 m', 'Vendidos em conjunto', 'Acesso pela TO-050 e ligação com o anel viário', 'Perto da futura sede da Prefeitura', 'Prédios do vídeo são simulação', 'Vista aérea: Google Earth, com marcação'] },
    { id: 'gorgulho', cod: 'PH-08', tipo: 'rural', tambem: 'lote', nome: 'Chácaras Gorgulho V', onde: 'TO-255, a 6,2 km do Auto Posto Visão, Porto Nacional', valor: 'R$ 1,5 milhão', num: 1500000,
      cidade: 'Porto Nacional', quartos: 0, finalidade: 'venda', capa: 'gorgulho', youtube: 'NYCGJHBXEBw',
      desc: 'Área de 78.684 m² vendida inteira, com projeto de 46 lotes. Não há venda de lote avulso.',
      resumo: 'Área inteira, 46 lotes em projeto', fotos: ['capa-gorgulho'], insta: 'reel/Dg-JgtSilI-/',
      itens: ['78.684 m² vendidos em bloco', '46 lotes em projeto, sem venda avulsa', 'Lago a menos de 2 km', 'Matrícula e levantamento georreferenciado apresentados ao interessado', 'Ruas e casas do vídeo são simulação'] },
    { id: 'buriti-garden', cod: 'PH-11', tipo: 'lote', nome: 'Lotes no Buriti Garden Prime', onde: 'Palmas, Tocantins', valor: 'R$ 285 mil cada', num: 285000,
      cidade: 'Palmas', quartos: 0, finalidade: 'venda', capa: 'buriti-garden', youtube: 'tHPw5V7SzmU',
      desc: 'Dois lotes de 251 m², lado a lado, em condomínio fechado de Palmas com área de lazer.',
      resumo: '2 lotes de 251 m², lado a lado', fotos: ['capa-buriti'], insta: 'reel/DeAMgvgiLYp/',
      itens: ['Lote quitado por R$ 285 mil', 'Ou R$ 74.900 de ágio e 146 parcelas de R$ 1.329', 'Piscina, academia e quadra', 'Pista de cooper e parque infantil', 'Segurança 24 horas', 'Confirme a disponibilidade'] },
    { id: 'apto-umuarama', cod: 'PH-14', tipo: 'casa', nome: 'Apartamento para alugar', onde: 'Setor Umuarama, Porto Nacional', valor: 'R$ 1.300 por mês', num: 0, mensal: 1300, aluga: 1,
      cidade: 'Porto Nacional', quartos: 2, finalidade: 'aluguel', capa: 'apto-umuarama', youtube: 'fD67T2Rnfho',
      desc: 'Apartamento de 2 quartos com sala e cozinha integradas, banheiro com box e área de serviço privativa. Tem ponto de ônibus na porta.',
      resumo: 'Aluguel, 2 quartos, sala e cozinha', fotos: ['umu-cozinha', 'umu-sala', 'umu-quarto', 'umu-banheiro', 'umu-servico'], insta: 'reel/DhjFXI9CePM/',
      itens: ['2 quartos', 'Sala e cozinha integradas', 'Banheiro com box', 'Área de serviço privativa', 'Ponto de ônibus na porta', 'Supermercado a poucos metros', 'Posto de saúde nas proximidades', 'Confirme a disponibilidade'] },
    { id: 'casa-guachpe', cod: 'PH-13', tipo: 'casa', nome: 'Casa segura para alugar', onde: 'Setor Guachpé, Porto Nacional', valor: 'R$ 1.500 por mês', num: 0, mensal: 1500, aluga: 1,
      cidade: 'Porto Nacional', quartos: 3, finalidade: 'aluguel', capa: 'casa-guachpe',
      desc: 'Casa de 3 quartos com móveis planejados, ar-condicionado nos quartos, câmeras e cerca elétrica.',
      resumo: 'Aluguel, 3 quartos, sendo 1 suíte', fotos: ['capa-guachpe'], insta: 'reel/DeItdYLRjiH/',
      itens: ['Ar-condicionado nos quartos', 'Móveis planejados', 'Câmeras e cerca elétrica', 'Garagem com portão elétrico', 'Água de poço', 'Confirme a disponibilidade'] },
    { id: 'kitnet', cod: 'PH-12', tipo: 'casa', nome: 'Kitnet para alugar', onde: 'Porto Nacional', valor: 'R$ 750 por mês', num: 0, mensal: 750, aluga: 1,
      cidade: 'Porto Nacional', quartos: 1, finalidade: 'aluguel', capa: 'kitnet', youtube: 'WBmGwn7wmc4',
      desc: 'Kitnet com quarto, sala, cozinha com balcão, área de serviço e varanda coberta.',
      resumo: 'Aluguel, quarto, sala e varanda', fotos: ['capa-kitnet'], insta: 'reel/DgAmf_RCux8/',
      itens: ['Quarto e sala', 'Cozinha com balcão americano', 'Lavanderia e área de serviço', 'Varanda coberta', 'Uma unidade anunciada', 'Confirme a disponibilidade'] }
  ],
  /* Contador de visitas reais. Só aparece na página inicial quando o total chegar ao mínimo.
     O número vem do robô do Google. Nunca escreva aqui um total inventado. */
  contador: null, // para ligar: { minimo: 1000 }. Precisa do robô do Google, que ainda não tem permissão
  depoimentos: [],

  /* Publicidade paga ou parceria: só entra com contrato assinado. Sai do site sozinha depois da data "ate".
     { nome: 'Empresa', servico: 'O que ela faz, sem promessa', cidade: 'Porto Nacional', link: 'https://...', ate: '2027-03-31' } */
  anunciantes: [],

  /* Notícias: resumo escrito por você, com fonte, data e link para a matéria original.
     { titulo: 'Título', resumo: 'Duas linhas, com as suas palavras', fonte: 'Nome do veículo', data: '2026-12-23', tema: 'Porto Nacional', link: 'https://...' } */
  noticias: [],

  /* imagem: nome do arquivo em img/canais, igual à foto do canal no WhatsApp */
  canais: [
    { nome: 'Porto Notícia News', imagem: 'porto-noticia', tema: 'Notícias da região', texto: 'Informações de Porto Nacional e região.', link: 'https://whatsapp.com/channel/0029VayU2R2EawdxCAvslV0T' },
    { nome: 'TOCANTINS RURAL', imagem: 'tocantins-rural', tema: 'Campo e agronegócio', texto: 'Fazendas, chácaras e sítios no Tocantins.', link: 'https://whatsapp.com/channel/0029Vb7OFRRDJ6GvOKhARY2y' },
    { nome: 'OLX TOCANTINS', imagem: 'olx-tocantins', tema: 'Classificados', texto: 'Compra, venda e troca. Canal independente, sem vínculo com a empresa OLX.', link: 'https://whatsapp.com/channel/0029VbEFYuI1iUxaRKqb6Z38' },
    { nome: 'ALUGUÉIS PORTO NACIONAL', imagem: 'alugueis-porto', tema: 'Locação', texto: 'Kitnets, casas e apartamentos para alugar.', link: 'https://whatsapp.com/channel/0029VbCNciaJf05h0G0z0J1j' }
  ]
};
