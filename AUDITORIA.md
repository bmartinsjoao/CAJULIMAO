# Caju Limão | Auditoria técnica e entrega

13 de dezembro de 2026 · Site estático · Brasília, DF

**Recomendação** — pronto para demonstração em portfólio. Para operação comercial, confirmar o conteúdo com a casa, testar os destinos externos nos aplicativos e conferir a publicação no endereço definitivo. A página inicial ainda ficou abaixo da meta de desempenho móvel.

## 1. Diagnóstico inicial e decisões

O projeto tinha seis páginas HTML com URLs próprias, CSS compartilhado e JavaScript sem framework. A navegação substitui cabeçalho, conteúdo e rodapé entre páginas locais. A composição em verde e creme, as fotografias, o CardNav, os botões e a animação de entrada já formavam uma identidade consistente. Os pontos fortes incluíam fotos responsivas, títulos únicos, dados das duas unidades, busca normalizada, diálogo nativo e suporte a movimento reduzido.

| Prioridade | Evidência inicial e risco | Decisão |
| --- | --- | --- |
| Alta | A abertura somava a espera pela página à sequência visual. O LCP simulado da inicial chegou a 5,05 s. | Preservar a sequência, reduzir intervalos, priorizar a fachada e antecipar fontes locais. |
| Alta | Sem o script de dados, o cardápio mostrava apenas a apresentação. | Oferecer uma versão estática acessível mesmo se o script falhar. |
| Alta | A quantidade inválida mantinha um link de WhatsApp sem o tamanho do grupo. | Bloquear a ação até a correção e anunciar o erro. |
| Alta | A navegação dinâmica podia aguardar indefinidamente por uma página ou script. | Limitar a espera a 10 s e recorrer à navegação normal. |
| Alta | A raiz Git local está acima do projeto. Os arquivos do site estavam sem rastreamento. | Preservar uma cópia local, evitar operações globais e deixar a publicação ao responsável. |
| Média | O foco voltava ao corpo do documento. O JSON-LD da página anterior permanecia no navegador. | Direcionar o foco ao conteúdo ou à unidade e sincronizar o cabeçalho do documento. |
| Média | A lógica de entrada estava repetida nas seis páginas. Faltavam sitemap e verificações reproduzíveis. | Centralizar a entrada e adicionar testes locais sem dependências de produção. |
| Baixa | Em telas de 320 px, o botão de reserva quebrava em duas linhas. | Ajustar o espaço interno e ampliar os alvos de toque. Preservar o formato dos componentes. |

## 2. Escopo e arquivos

- **index.html, cardapio.html, contato.html, delivery.html, eventos.html e unidades.html** — recursos locais, remoção do código de entrada repetido, imagens responsivas e preservação dos links reais. A inicial ganhou referência WebSite, o cardápio ganhou Menu e as duas entidades Restaurant existentes foram mantidas.
- **navigation.js** — controla a entrada, o encerramento da cortina, o limite de espera, o foco, os metadados e as transições. O HTML do pré-carregador usa modelos fixos do projeto. Dados de busca e mensagens não entram nesses modelos.
- **script.js e styles.css** — leitura do cabeçalho, pesquisa agrupada por quadro, nomes acessíveis dos destaques, recuperação de imagens indisponíveis, erro no simulador, estilos de impressão, toque e tempos de animação. A lógica de empilhamento em **home.js** foi preservada.
- **menu-data.js, tools/gerar-cardapio.cjs e cardapio-simples.html** — uma fonte de dados para o menu interativo e a alternativa estática. O arquivo gerado contém 215 itens de nove categorias, descrições, variações e preços. A versão de leitura não disputa indexação com a principal.
- **assets/** — variações da fachada, capa do cardápio, selo, drinque, três fotos de eventos e 124 miniaturas otimizadas. As fotos de detalhe foram preservadas. Fraunces e Work Sans em WOFF2, com as respectivas licenças em assets/fonts. A renderização deixou de depender do serviço externo de fontes.
- **sitemap.xml, robots.txt e tools/verificar.test.cjs** — seis URLs canônicas, orientação de rastreamento e regressão local.

## 3. Desempenho

Lighthouse 13.8.0, Chrome local em modo móvel simulado, servidor HTTP em loopback, mesmas categorias e método de execução. Uma coleta inicial e uma coleta de entrega por URL. Houve rodadas intermediárias para orientar ajustes. Os números variam com a máquina e o momento da coleta. A tabela informa os resultados das duas pontas, sem escolher o melhor valor intermediário.

| Página | Desempenho /100 | LCP simulado (s) | TBT (ms) | Transferência (KiB) | Requisições HTTP |
| --- | ---: | ---: | ---: | ---: | ---: |
| Início | 77 → 86 | 5,05 → 4,14 | 0 → 83 | 863 → 690 | 17 → 16 |
| Cardápio | 98 → 94 | 1,44 → 2,06 | 149 → 197 | 860 → 666 | 33 → 31 |
| Eventos | 93 → 97 | 1,68 → 2,42 | 279 → 73 | 568 → 453 | 13 → 12 |
| Unidades | 97 → 99 | 1,48 → 1,41 | 189 → 98 | 275 → 251 | 10 → 9 |
| Delivery | 99 → 100 | 1,43 → 1,22 | 39 → 25 | 274 → 250 | 10 → 9 |
| Contato | 99 → 100 | 1,43 → 1,22 | 14 → 58 | 273 → 249 | 10 → 9 |

**Acessibilidade, boas práticas e SEO** obtiveram 100/100 nas seis páginas nas duas coletas. **CLS** foi zero em todas. O volume transferido inclui os recursos carregados durante cada análise. As contagens HTTP excluem URLs de dados.

**Metas não atingidas.** A inicial ficou abaixo de 90 e acima dos 2,5 s de LCP simulado. A última medição identificou uma letra animada do título como elemento do LCP. Na execução local sem a projeção de rede e CPU do Lighthouse, o LCP observado da inicial passou de 3,66 s para 1,68 s. São métricas de laboratório diferentes. O cardápio perdeu quatro pontos e, assim como eventos, teve aumento de LCP apesar de transferir menos dados. Repetir várias coletas na hospedagem e comparar medianas antes de atribuir uma causa.

**INP e dados de campo** ficaram sem medição. TBT mede bloqueio da thread principal no ensaio de carregamento. Para validar a experiência real, acompanhar o percentil 75 em celulares e computadores, com metas de LCP até 2,5 s, INP até 200 ms e CLS até 0,1. [Referência de métricas do web.dev](https://web.dev/articles/vitals?hl=pt-br).

## 4. Verificação

| Estado | Cobertura e resultado |
| --- | --- |
| Aprovado | Seis páginas em Chrome com o prefixo /CAJULIMAO/ simulado e menu aberto. Larguras de 320, 360, 390, 480, 481, 600, 704, 705, 768, 844, 940, 1280, 1440 e 1920 px. Sem transbordamento horizontal da página nos cenários verificados. |
| Aprovado | Pré-carregador, nove letras, vidro exclusivo da inicial, entrada das seções, empilhamento, atalhos da galeria e do topo, movimento reduzido e retorno à inicial. |
| Aprovado | Teclas Tab, Enter e Escape, atalho para o conteúdo, menu, diálogo, foco após troca de página, histórico de ida e volta, âncora do Sudoeste e sincronização dos dados estruturados. |
| Aprovado | Nove categorias, consulta por rabada, busca vazia de resultados, limpeza e foto de detalhe. O Chrome decodificou 358 arquivos de imagem do menu. As listas passaram por cinco larguras por categoria. |
| Aprovado | Galeria de eventos por toque e teclado, FAQ, três totais para 15 pessoas, alteração para 16, mínimo de convidados, bloqueio com 12, unidade e mensagem do WhatsApp. Nenhuma mensagem foi enviada. |
| Aprovado | As seis páginas e o cardápio em texto abriram sem JavaScript. A alternativa permaneceu acessível ao bloquear navigation.js e menu-data.js. Geração de PDF de teste pelo Chrome. |
| Aprovado | Testes locais de referências, caixa dos nomes, âncoras, sitemap, JSON-LD, preços e sincronização da versão impressa. Sem erros de execução, console ou respostas HTTP de erro no percurso interno monitorado. |
| Aprovado apenas no transporte | Get In e Maps das duas unidades, dois links 99Food, Instagram, WhatsApp e Cajupar responderam HTTP 200, incluindo redirecionamentos. A resposta confirma acesso ao destino web. |
| Reprovado no teste automatizado | O iFood respondeu HTTP 403 com desafio de acesso. O link original foi preservado. Validar manualmente no aplicativo. |
| Não testado | Reservas concluídas, pedidos, pagamento, envio do formulário externo, entrega das mensagens, aparelhos físicos, Safari, Firefox e navegação com leitores de tela reais. |
| Sem dados no ambiente | Resultados de visitantes reais, indexação, configuração do domínio final, políticas do servidor e desempenho da publicação após o envio ao GitHub. |

## 5. Operação, segurança e próximos passos

1. **Publicação.** Conferir a raiz com `git rev-parse --show-toplevel` e o escopo com `git status --short -- .`. Evitar adicionar a pasta pessoal. O site funciona em hospedagem estática sem instalar pacotes. Nenhum commit ou push foi feito nesta entrega.
2. **Dados da casa.** Confirmar endereços, horários, preços e links com a operação. Em eventos, revisar a campanha de fim de ano de 2026, o mínimo de 15 pessoas, a duração e os três valores. A calculadora é uma estimativa sem taxa de serviço ou extras. Ao mudar preços, conferir o valor exibido e os centavos em data-price.
3. **Manutenção do cardápio.** Editar menu-data.js, incluir as imagens e executar os comandos abaixo com Node. Publicar o HTML gerado junto com os dados. Não editar diretamente cardapio-simples.html.

   ```sh
   node tools/gerar-cardapio.cjs
   node --test tools/verificar.test.cjs
   ```

4. **SEO.** O projeto usa https://bmartinsjoao.github.io/CAJULIMAO/ como base. Conferir esse endereço após a publicação e enviar o sitemap no Search Console. O robots.txt dentro do subdiretório não controla o domínio. Se houver acesso ao site raiz, incorporar a referência ao sitemap ao arquivo existente sem substituir regras de outros projetos. [Orientação do Google sobre o local do robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt?hl=pt-br). Validar os dados das unidades com o [guia de empresas locais](https://developers.google.com/search/docs/appearance/structured-data/local-business?hl=pt-br).
5. **Segurança.** Revisão defensiva do código local e das dependências. Nenhuma credencial privada evidente nos arquivos analisados. A navegação busca HTML da mesma origem. O simulador monta o link com texto codificado e não grava dados pessoais. O armazenamento de sessão guarda o estado de entrada e transição. Preservar a separação entre modelos fixos e [texto de dados](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent). Não houve teste de intrusão. Tratar qualquer edição de menu-data.js como alteração de código confiável.
6. **Evolução.** Manter arquivos estáticos enquanto as atualizações forem esporádicas. Um gerador de cabeçalho e rodapé reduz divergências se surgirem outras páginas. Um painel editorial só se justifica com atualizações frequentes por pessoas sem acesso ao código. Exige autenticação, permissões, revisão e manutenção. Banco de dados e integrações transacionais só fazem sentido para disponibilidade própria ou sincronização automática. Isso acrescenta hospedagem, backups, suporte e possíveis tarifas de API. Não foram implantados.

## 6. Avaliação técnica

Notas de engenharia em uma escala de 0 a 10. São um julgamento do projeto entregue, independente das notas automatizadas.

| Critério | Nota | Fundamentação |
| --- | ---: | --- |
| Código | 8,5 | Funções delimitadas e verificações locais. O script compartilhado ainda reúne regras de várias páginas. |
| Arquitetura | 8,0 | A estrutura estática atende ao porte atual. Cabeçalho e rodapé continuam repetidos para conservar a navegação sem scripts. |
| Design | 9,0 | Fotografias e tipografia próprias com hierarquia consistente. A abertura privilegia o ritmo visual. |
| Responsividade | 9,0 | Boa cobertura em 14 larguras. Faltam aparelhos reais e outros motores de navegador. |
| SEO | 8,5 | Metadados e mapa de URLs consistentes. A indexação e o arquivo da raiz dependem da hospedagem. |
| Acessibilidade | 8,5 | Teclado, foco, mensagens e leitura alternativa verificados. Falta ensaio assistivo manual. |
| Desempenho | 8,0 | Menos bytes em todas as páginas. LCP da inicial acima da meta e variação no cardápio. |
| Manutenibilidade | 8,0 | Testes e geração automática da versão de leitura. A campanha sazonal ainda exige conferência manual. |
| Prontidão comercial | 8,0 | Adequado para apresentação. Operação pública depende da homologação de canais, conteúdo e domínio. |
