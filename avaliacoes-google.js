/* ============================================================================
   KNJ TUR — Avaliações do Google exibidas na página inicial do site
   ----------------------------------------------------------------------------
   Este é o ÚNICO arquivo que guarda as avaliações mostradas na seção
   "Histórias que Começaram Conosco" (index.html, seção .reviews-dark).
   A página lê esta lista e monta os cartões sozinha. Para atualizar a
   seção NÃO é preciso mexer no index.html: basta editar este arquivo,
   commitar e dar push no repositório knjtur/knjtur.com.

   FORMATO DE CADA REGISTRO (um objeto por avaliação):
     {
       "autor":    "Nome Sobrenome",   // nome exatamente como está no Google
       "estrelas": 5,                  // nota de 1 a 5 (número, sem aspas)
       "texto":    "Texto da avaliação, exatamente como publicado no Google.",
       "foto":     "https://..."       // OPCIONAL: URL da foto de perfil do
                                       // autor no Google (ver abaixo)
     }
   - As iniciais do avatar são geradas automaticamente a partir do nome
     e aparecem quando o registro NÃO tem "foto" (ou se a foto falhar
     ao carregar — a página troca sozinha para as iniciais).
   - FOTO: só preencher "foto" com a URL REAL da foto de perfil daquele
     autor no Google, confirmada numa fonte do próprio Google (ex.:
     campo photoUri das authorAttributions na API Places, ou a foto
     exibida ao lado da avaliação no perfil da empresa no Google).
     Foto não confirmada NÃO entra: sem certeza, omitir o campo e a
     avaliação fica com as iniciais. Nunca usar foto de banco de
     imagens nem de outra pessoa.
   - A ordem da lista é a ordem na página: a PRIMEIRA avaliação da lista
     é a primeira exibida. Avaliação nova entra no TOPO da lista.
   - Não inventar avaliação, nome, nota nem texto: só entra o que estiver
     publicado de verdade no perfil da KNJ TUR no Google.
   - Textos muito longos podem ser cortados no fim com "…" (como o Google
     faz na prévia), nunca reescritos.

   COMO ADICIONAR UMA AVALIAÇÃO NOVA (passo a passo):
     1. Abrir o perfil da KNJ TUR no Google e copiar nome, nota e texto
        da avaliação nova, exatamente como publicados. Se a foto de
        perfil do autor puder ser confirmada no Google, copiar também
        a URL dela para o campo "foto"; se não puder, omitir o campo.
     2. Abrir este arquivo (avaliacoes-google.js) e inserir um objeto novo
        logo depois da linha "window.KNJ_AVALIACOES_GOOGLE = [", seguindo
        o formato acima, com vírgula no fim do objeto.
     3. Conferir a sintaxe: cada objeto entre { } e separado por vírgula;
        textos entre aspas duplas, sem aspas duplas dentro do texto.
     4. Salvar, commitar e dar push na branch main do repositório
        knjtur/knjtur.com. O GitHub Pages publica sozinho em ~1-2 minutos.
     5. Conferir no ar: https://www.knjtur.com (a seção fica na página
        inicial, abaixo de "Histórias que Começaram Conosco").
   Observação: a atualização NÃO é automática em tempo real. Ela acontece
   quando alguém (ou a rotina periódica de conferência) repete os passos
   acima. O total "32 avaliações" da pílula acima dos cartões é texto do
   index.html e só muda editando lá.
   ============================================================================ */
window.KNJ_AVALIACOES_GOOGLE = [
  {
    "autor": "Juliana de Canopo",
    "estrelas": 5,
    "foto": "https://lh3.googleusercontent.com/a-/ALV-UjXR04CpxraikEACAZCeOljF4CdarUeWv609uKsJqchEqzyHk45n=w72-h72-p-rp-mo-br100",
    "texto": "Foi ótimo o Kenji é extremamente atencioso, me ajudou em cada detalhe sempre buscando o melhor custo benefício e nossa viagem foi simplesmente incrível ❤️"
  },
  {
    "autor": "Gabriela Lopes",
    "estrelas": 5,
    "foto": "https://lh3.googleusercontent.com/a-/ALV-UjWmnMUYbiSYCBqRH6E2N35B8cJpHc8VKGBwb_ADnMPtl1nCYP_gfw=w72-h72-p-rp-mo-ba12-br100",
    "texto": "Tivemos uma experiência excelente com a KNJ TUR. O Kenji nos auxiliou em absolutamente todos os detalhes da viagem, sempre com muita atenção, suporte e agilidade. Mesmo diante de imprevistos, bastava uma mensagem para tudo ser resolvido rapidamente. O atendimento foi extremamente humano, personalizado e nos trouxe muita segurança antes e durante toda a viagem…"
  },
  {
    "autor": "Murilo Camargo",
    "estrelas": 5,
    "foto": "https://lh3.googleusercontent.com/a-/ALV-UjWWbD1CvnX3_YJDIjKQLV_3k4yx8RfsYn4yIk_avkBws573VqXVtw=w72-h72-p-rp-mo-ba12-br100",
    "texto": "Recebi um excelente atendimento, rápido, prático e com todas as informações que eu precisava. Passagens aéreas, reservas de hotel, dicas de cada destino…"
  },
  {
    "autor": "Kaio Oliveira",
    "estrelas": 5,
    "foto": "https://lh3.googleusercontent.com/a-/ALV-UjWPvSSn83wxX_2AUv6ns8HdvnDfrO4FhrwnTGyukxFGI-IndVJ0=w72-h72-p-rp-mo-br100",
    "texto": "Kenji é um excelente profissional: entende exatamente o que você precisa e se dedica a encontrar as melhores opções de roteiros e acomodações."
  },
  {
    "autor": "Eduardo Bergamo",
    "estrelas": 5,
    "foto": "https://lh3.googleusercontent.com/a-/ALV-UjXKeFR87PvS0ojTyvR2Ua-5AcUIb6FhfZkZ3hqWnpAuAElYX5Iytw=w72-h72-p-rp-mo-ba12-br100",
    "texto": "Falei diretamente com o Kenji que me orientou em diversos detalhes para o agendamento e preparação. Agência excelente e atendimento impecável."
  }
];
