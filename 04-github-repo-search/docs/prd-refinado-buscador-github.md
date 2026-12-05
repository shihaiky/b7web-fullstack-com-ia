# PRD — Buscador de Repositórios no GitHub

## Briefing de produto, UI e UX para geração de interface

> **Objetivo deste documento:** orientar uma IA de geração de interfaces a criar um design visualmente marcante, moderno e profissional para desktop e mobile, pronto para ser levado ao Figma e usado como referência durante o desenvolvimento.

---

## 1. Visão geral do produto

Criar uma aplicação web que permita pesquisar repositórios públicos do GitHub por palavra-chave e visualizar os resultados de forma clara, organizada e agradável.

A experiência deve ser simples e direta: o usuário informa um termo, envia a busca e analisa uma lista de repositórios ordenados por quantidade de estrelas.

A interface deve transmitir tecnologia, confiança e qualidade, sem parecer um painel administrativo genérico. O design precisa valorizar a leitura dos resultados e tornar a ação principal — pesquisar — imediatamente óbvia.

## 2. Objetivos da experiência

- Tornar a pesquisa fácil de encontrar e usar, tanto com mouse quanto com teclado.
- Apresentar as informações de cada repositório com hierarquia visual clara.
- Permitir que o usuário compare rapidamente nome, autor, descrição, linguagem e popularidade dos repositórios.
- Oferecer feedback visual consistente durante carregamento, ausência de resultados e falhas.
- Manter uma experiência visual coesa em telas grandes, tablets e celulares.

## 3. Público e contexto de uso

A aplicação é voltada a pessoas que desejam descobrir ou consultar repositórios públicos do GitHub por meio de uma busca rápida. O usuário pode estar explorando bibliotecas, ferramentas, projetos de estudo ou exemplos de código.

Não é necessário criar cadastro, autenticação ou onboarding. A pessoa deve conseguir abrir a aplicação e começar a pesquisar imediatamente.

## 4. Funcionalidades e comportamento

### 4.1 Busca de repositórios

- Disponibilizar um campo de busca em destaque na interface.
- O usuário digita uma palavra-chave ou tecnologia, por exemplo: `react`, `next.js` ou `machine learning`.
- A pesquisa deve ser enviada **somente quando o usuário pressionar ENTER**. Não executar busca em tempo real enquanto a pessoa digita.
- Em dispositivos móveis, a tecla **Buscar/Search** do teclado virtual deve executar a mesma ação de envio.
- Exibir os repositórios retornados pela API do GitHub.
- A busca deve manter o termo digitado visível após o envio.

**Importante para o design:** não representar a busca como um campo que filtra os resultados a cada tecla. A interface deve comunicar, de forma discreta, que a pesquisa é enviada pelo Enter. Não adicionar filtros, autocomplete ou busca instantânea.

### 4.2 Informações de cada repositório

Cada item da lista de resultados deve apresentar:

| Informação | Apresentação esperada |
|---|---|
| Autor | Foto/avatar e nome do autor |
| Repositório | Nome do repositório, com destaque visual e fácil leitura |
| Descrição | Texto descritivo do repositório, com quebra de linha natural |
| Linguagem | Linguagem principal, apresentada como metadado ou etiqueta discreta |
| Estrelas | Quantidade de estrelas, acompanhada de ícone reconhecível |
| Link | Link direto para abrir o repositório no GitHub |

O link do repositório deve ser visualmente identificável como uma ação. Usar um texto objetivo, como **Ver repositório**, ou tornar o nome do repositório o link principal. Não criar ações que não estejam previstas neste documento.

Quando algum dado opcional não estiver disponível na resposta da API, a composição do card deve continuar alinhada e elegante. Não inventar valores nem exibir campos vazios ou textos como `undefined`/`null`.

### 4.3 Estados da interface

O design deve contemplar os estados abaixo. Eles devem parecer partes do mesmo produto, mantendo tipografia, cores, espaçamentos e componentes consistentes.

#### A. Estado inicial (antes da primeira busca)

- Exibir a estrutura principal da aplicação e o campo de busca em posição de destaque.
- Apresentar uma mensagem curta que explique o propósito da ferramenta, por exemplo: **Encontre repositórios no GitHub**.
- Usar uma orientação breve no campo ou abaixo dele para indicar que a busca é enviada com Enter.
- Não confundir este estado com o estado sem resultados: ainda não houve uma pesquisa.
- Evitar elementos decorativos excessivos ou conteúdo fictício que pareça resultado real.

#### B. Carregamento (loading)

- Indicar claramente que a pesquisa está em andamento.
- Preferir skeletons que antecipem a estrutura dos cards de resultado, acompanhados de uma indicação textual discreta, como **Buscando repositórios...**.
- Evitar mudanças bruscas de layout quando os resultados forem carregados.

#### C. Resultados

- Exibir uma lista vertical de repositórios.
- Separar visualmente os itens sem excesso de bordas, divisórias ou elementos decorativos.
- Manter autor, nome, descrição e metadados fáceis de localizar em uma leitura rápida.
- Dar destaque suficiente ao link para abrir o repositório.

#### D. Estado sem resultados (empty state)

- Informar de maneira amigável que nenhum repositório foi encontrado para o termo pesquisado.
- Manter o termo da pesquisa visível no campo.
- Orientar a pessoa a tentar outra palavra-chave ou simplificar o termo.
- Usar uma ilustração ou ícone simples apenas se contribuir para a compreensão; não usar uma imagem genérica de erro.

#### E. Estado de erro

- Exibir uma mensagem clara e humana quando a requisição falhar.
- Não mostrar detalhes técnicos, códigos internos ou mensagens brutas da API ao usuário.
- Manter o termo pesquisado no campo para que a pessoa possa corrigir ou repetir a busca.
- O erro deve ser visualmente distinto do estado sem resultados: uma falha na requisição não significa que a busca não encontrou repositórios.

---

## 5. Direção visual e identidade da interface

### 5.1 Conceito visual

Criar uma interface **dark-first**, sofisticada e contemporânea, com aparência de produto digital bem construído. O resultado deve ser visualmente atraente e memorável, mas continuar funcional, legível e focado no conteúdo.

Referências de linguagem visual (não copiar telas existentes):

- Produtos SaaS modernos e ferramentas de desenvolvimento.
- Interfaces editoriais com excelente tipografia e hierarquia.
- Dashboards minimalistas de alta qualidade, sem aparência excessivamente corporativa.
- Componentes com superfícies em camadas, contraste bem controlado e detalhes de interação refinados.

A interface não deve parecer um template genérico. Criar uma composição própria, com atenção especial ao cabeçalho, à área de busca e à apresentação dos resultados.

### 5.2 Tema e paleta

- O tema padrão deve ser **dark**.
- Usar um fundo principal bem escuro, mas não necessariamente preto puro.
- Diferenciar o fundo das superfícies dos cards por meio de pequenas variações de luminosidade.
- Utilizar uma cor de destaque contemporânea — por exemplo, violeta, índigo ou azul elétrico suavizado — para foco, ações e detalhes selecionados.
- Reservar cores semânticas para estados de sucesso, aviso ou erro, sem depender apenas da cor para comunicar significado.
- Garantir contraste suficiente entre texto, ícones, bordas e superfícies.

Sugestão de direção cromática (a IA pode ajustar os tons para alcançar melhor harmonia e contraste):

| Token | Direção sugerida | Exemplo |
|---|---|---|
| Fundo principal | Azul-carvão ou grafite muito escuro | `#0B0F14` |
| Superfície principal | Grafite azulado | `#121923` |
| Superfície elevada | Um tom mais claro que os cards base | `#192330` |
| Bordas | Linha sutil, sem alto contraste | `#283341` |
| Texto principal | Branco suave | `#F3F6FA` |
| Texto secundário | Cinza frio claro | `#A5B0BE` |
| Texto auxiliar | Cinza de menor ênfase, ainda legível | `#7F8B9A` |
| Destaque | Violeta/índigo ou azul contemporâneo | `#8878F8` |

Os códigos são referências iniciais, não valores obrigatórios. Ajustar a paleta para manter consistência, acessibilidade e boa leitura.

### 5.3 Tipografia

- Utilizar uma família sans-serif moderna e altamente legível, como Inter, Geist ou equivalente.
- Criar hierarquia clara entre título da página, título do repositório, nome do autor, descrição e metadados.
- Evitar excesso de pesos, tamanhos ou estilos diferentes.
- Usar line-height confortável para textos e descrições.
- Garantir boa legibilidade em telas pequenas.

### 5.4 Formas, superfícies e detalhes

- Utilizar cantos arredondados consistentes, preferencialmente entre 12 e 18 px para cards e áreas principais.
- Aplicar bordas discretas e sombras suaves apenas quando ajudarem a separar camadas.
- Usar profundidade com sutileza; evitar excesso de glassmorphism, brilho neon ou gradientes decorativos.
- Ícones devem pertencer à mesma família visual, ter espessura consistente e ser facilmente reconhecíveis.
- Usar microinterações discretas em hover, foco e pressionamento, sem comprometer a performance ou a clareza.

---

## 6. Estrutura e layout responsivo

**Não existe uma largura fixa obrigatória de 700 px.** A composição deve se adaptar ao conteúdo e ao tamanho da tela. Priorizar uma largura confortável de leitura, sem deixar a interface estreita demais em desktop ou excessivamente espalhada em monitores grandes.

### 6.1 Desktop

Criar uma versão desktop completa, considerando como referência uma viewport de aproximadamente **1440 × 900 px**.

- Usar um container centralizado e responsivo, com largura máxima sugerida entre **1080 e 1200 px**, ajustável conforme a composição visual.
- Aplicar margens laterais generosas e espaçamento vertical equilibrado.
- Criar um cabeçalho enxuto com identidade/nome da ferramenta e, se fizer sentido, um elemento visual discreto relacionado ao GitHub.
- Posicionar título e breve explicação próximos à área de busca, formando uma hierarquia inicial clara.
- Dar destaque ao campo de pesquisa sem transformar a página em um formulário grande.
- Apresentar resultados em uma lista vertical de cards ou linhas-card com boa largura de leitura.
- Distribuir os dados dentro de cada resultado de forma organizada, sem comprimir a descrição ou deixar os metadados soltos.
- Evitar colunas desnecessárias: a prioridade é a leitura rápida de cada repositório.

### 6.2 Tablet

Criar uma adaptação para larguras intermediárias, aproximadamente entre **768 e 1023 px**.

- Reduzir margens e espaçamentos de forma proporcional.
- Manter a busca em destaque e os resultados em uma única coluna, salvo se houver uma solução claramente superior para a leitura.
- Permitir que os metadados quebrem ou mudem de posição sem sobreposição.
- Preservar tamanhos confortáveis de texto e áreas interativas.

### 6.3 Mobile

Criar uma versão mobile própria, considerando como referência uma viewport de aproximadamente **390 × 844 px**. Não basta reduzir proporcionalmente a versão desktop: reorganizar os elementos para uma experiência natural em telas estreitas.

- Usar layout de uma única coluna e aproveitar a largura disponível, com margens laterais consistentes de aproximadamente 16 a 20 px.
- Manter o título e a descrição compactos, sem ocupar espaço excessivo antes da busca.
- Fazer o campo de pesquisa ocupar praticamente toda a largura disponível.
- Mostrar uma indicação curta de que a busca é enviada pela tecla Buscar/Enter do teclado virtual.
- Empilhar as informações dos repositórios quando necessário; não comprimir texto para forçar uma linha horizontal.
- Permitir que nomes longos, descrições e nomes de linguagem quebrem linha corretamente.
- Manter o link para abrir o repositório fácil de tocar e localizar.
- Usar áreas de toque de pelo menos 44 × 44 px para controles interativos.
- Respeitar as áreas seguras do dispositivo e evitar rolagem horizontal.
- Manter o conteúdo importante acessível sem depender de hover.

### 6.4 Comportamento entre tamanhos

- O layout deve ser fluido, não baseado em dimensões rígidas de um único mockup.
- Cards, textos e campos devem se adaptar sem cortes, sobreposições ou desalinhamentos.
- Validar os estados inicial, loading, resultados, sem resultados e erro em desktop e mobile.
- Priorizar consistência visual entre breakpoints, permitindo reorganização quando necessário.

---

## 7. Componentes principais

A IA de design deve criar componentes consistentes e reutilizáveis para:

1. **Cabeçalho:** nome/identidade da ferramenta e elemento de marca discreto, se apropriado.
2. **Área introdutória:** título principal e texto curto explicativo.
3. **Campo de busca:** ícone de pesquisa, placeholder útil, foco evidente e indicação de envio pelo Enter.
4. **Card/linha de repositório:** avatar, autor, nome do projeto, descrição, linguagem, estrelas e link.
5. **Metadados:** linguagem e quantidade de estrelas com ícones ou etiquetas discretas.
6. **Skeleton de carregamento:** versão temporária do card, coerente com o layout final.
7. **Empty state:** mensagem e orientação para tentar outro termo.
8. **Estado de erro:** mensagem amigável e tratamento visual específico.

Criar estados visuais dos componentes: padrão, hover, foco por teclado, pressionado e, quando aplicável, desabilitado ou carregando.

---

## 8. Requisitos de UX e acessibilidade

- A ação principal deve ser identificável sem precisar explorar a interface.
- O campo de busca deve ter rótulo acessível, não depender exclusivamente do placeholder e apresentar foco visível.
- A navegação por teclado deve ser possível, com ordem de foco lógica.
- Não usar apenas cor para diferenciar erro, carregamento ou outros estados; combinar cor com texto e/ou ícone.
- Manter contraste adequado entre texto e fundo, buscando conformidade com WCAG AA.
- Evitar fontes pequenas, excesso de informação, elementos piscando e animações chamativas.
- Usar feedback visual claro ao passar o mouse, focar ou interagir com links e controles.
- Garantir que o design funcione sem hover em dispositivos touch.
- Evitar textos longos dentro de botões, etiquetas ou metadados.

---

## 9. Escopo e limites

A interface deve representar somente as funcionalidades descritas neste PRD. **Não adicionar por iniciativa própria**:

- Login, cadastro ou perfil de usuário.
- Favoritos, histórico de pesquisas ou listas salvas.
- Filtros por linguagem, autor ou data.
- Ordenação configurável pelo usuário.
- Autocomplete ou sugestões em tempo real.
- Paginação ou carregamento infinito.
- Alternância de tema claro/escuro; o tema padrão e solicitado é dark.
- Gráficos, estatísticas adicionais ou métricas que não estejam especificadas.

O objetivo é entregar uma experiência visual excelente para uma ferramenta simples de busca, sem aumentar desnecessariamente o escopo do produto.

---

## 10. Contexto técnico para preservar o comportamento do produto

Esta seção serve como referência de produto e implementação. A IA de design não precisa desenhar elementos técnicos, mas não deve propor uma experiência que contradiga estas regras.

### 10.1 API do GitHub

- **Endpoint:** `https://api.github.com/search/repositories?q={PALAVRA-CHAVE}&sort=stars&per_page=10`
- `{PALAVRA-CHAVE}` é substituído pelo termo digitado pelo usuário.
- Os resultados são ordenados por estrelas (`sort=stars`) e limitados a 10 itens por página (`per_page=10`).

### 10.2 Requisição HTTP

- Usar `fetch` nativo do JavaScript.
- Implementar com `async/await` dentro de `try/catch`.
- Verificar o `status` da resposta antes de processar os dados.

### 10.3 Eventos e estrutura do código

- Todos os event listeners devem ser registrados no JavaScript.
- Nenhum evento (`onclick`, `onkeydown` etc.) deve ser definido diretamente no HTML.

---

## 11. Entregáveis esperados da IA de design

Gerar uma proposta completa de UI/UX, com qualidade visual de produto pronto para apresentação, incluindo:

1. **Tela desktop** em alta fidelidade, com estado inicial e estado de resultados.
2. **Tela mobile** em alta fidelidade, com estado inicial e estado de resultados.
3. **Variações de estado** para loading, sem resultados e erro, em desktop e mobile. Podem ser apresentadas como frames adicionais ou variantes bem organizadas.
4. **Componentes reutilizáveis** para busca, cards de repositório, metadados e mensagens de estado.
5. **Direção de design consistente**, incluindo paleta, tipografia, espaçamentos, raios, bordas, sombras e estilos de ícones.
6. **Comportamentos responsivos claros**, para que a composição possa ser recriada no Figma e implementada sem depender de medidas arbitrárias.

### Orientações finais para geração

- Priorizar qualidade visual, hierarquia, alinhamento, consistência e usabilidade.
- Entregar uma interface original, moderna, refinada e visualmente impactante, mas sem exageros decorativos.
- Não limitar o layout a 700 px; escolher a largura com base na melhor composição e leitura em cada viewport.
- Não criar apenas uma versão desktop e reduzi-la para mobile: projetar e demonstrar os dois contextos.
- Usar conteúdo de exemplo realista apenas para demonstrar a composição visual. Deixar claro que os dados são ilustrativos e não representam resultados reais de uma busca executada.
- Manter todos os elementos e estados fiéis às funcionalidades e limitações descritas neste PRD.
