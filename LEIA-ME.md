# Site da PH Conecta Imóveis

Site em HTML, CSS e JavaScript, sem banco de dados e sem mensalidade. Hoje é servido pelo GitHub Pages, com o domínio na Hostinger.

## Como publicar

1. Extraia o arquivo zip em uma pasta do computador.
2. No repositório do site no GitHub, abra **Add file > Upload files**.
3. Arraste tudo o que está dentro da pasta extraída (os arquivos e as pastas, não o zip).
4. Escreva "Evolução do site" e toque em **Commit changes**. O site atualiza em alguns minutos.

Não apague nada do que já está lá. As fotos e os vídeos antigos continuam em uso, e o arquivo `CNAME` liga o site ao domínio.

**Para voltar atrás:** no GitHub, abra o commit da publicação e use **Revert**.

## No dia a dia: `dados.js`

| Quero | Mudo |
|---|---|
| Trocar o preço | `valor` (texto), `num` (número da venda) ou `mensal` (aluguel) |
| Marcar reservado, vendido ou alugado | acrescente `status: 'vendido',` |
| Trocar o vídeo | `youtube`: o código depois de `/shorts/` |
| Trocar a capa | arquivo em `img/capas`, 540 x 960, formato webp |
| Publicar notícia | lista `noticias`, com resumo próprio, fonte e link |
| Publicar depoimento | lista `depoimentos`, só com autorização |
| Mostrar o e-mail | campo `email` |

Preço e status mudam no site assim que o arquivo é salvo. Depois de mudar preço, textos ou incluir imóvel, rode o gerador para atualizar também o que o Google lê:

    node ferramentas/gerar.mjs

A imagem do link no WhatsApp fica em `img/og` (1200 x 630) e também mostra o preço. Troque a imagem quando o preço mudar.

## Estrutura

- `index.html`, páginas de serviço, guias e `imovel/`: gerados, não edite à mão
- `ferramentas/gerar.mjs`: modelos das páginas
- `ferramentas/textos-inicio.html`: perfil, região, perguntas, contato e formulários
- `css/estilo.css`, `js/site.js`, `js/cartao.js`: visual e funcionamento

## Integrações

- WhatsApp: abre a conversa com a mensagem escrita. Nada é gravado no site.
- Google Analytics: só com permissão do visitante. Eventos: `ver_imovel`, `ver_video`, `busca_imovel`, `clique_whatsapp`, `formulario_whatsapp`, `compartilhar`, `clique_canal`.
- Previsão do tempo: MET Norway, sem chave, com cópia de 1 hora no aparelho.
- Não ligados: CRM, assistente de IA, Google Tag Manager, pixels de anúncio.
