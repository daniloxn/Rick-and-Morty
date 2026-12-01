# Documentação: Personagens de Rick and Morty

Site que lista os personagens de Rick and Morty, com busca por nome, filtro por status, paginação e uma tela de detalhes. Os dados vêm da [Rick and Morty API](https://rickandmortyapi.com/documentation).

## Como abrir

Dê duplo clique no `index.html`. Não precisa de servidor nem de instalação.

## Estrutura de arquivos

```
index.html                 → estrutura da página (o que aparece)
css/estilo.css             → cores, layout e responsividade
js/configuracoes.js        → valores fixos (endereço da API, tempo limite, traduções)
js/servicoRickAndMorty.js  → único arquivo que faz requisições à API
js/interface.js            → único arquivo que mexe na página (cria cartões, mensagens, detalhes)
js/principal.js            → liga os eventos (busca, botões) e coordena a API com a tela
```

A regra principal: `servicoRickAndMorty.js` não mexe na página, e `interface.js` não chama a API. Assim, cada parte fica fácil de entender e de trocar.

A ordem dos `<script>` no `index.html` importa: `configuracoes.js`, `servicoRickAndMorty.js`, `interface.js` e por último `principal.js`.

## Fluxo de uma busca

1. O usuário digita um nome, escolhe um status e clica em **Buscar**.
2. `principal.js` (`aoEnviarBusca`) guarda os filtros e volta para a página 1.
3. `carregarPagina` chama `buscarPersonagens` em `servicoRickAndMorty.js`.
4. O serviço faz `GET /character?page=1&name=...&status=...` e converte cada personagem para o formato da tela.
5. `interface.js` desenha os cartões e atualiza a paginação.

## Funções principais

### `js/servicoRickAndMorty.js`

| Função | O que faz |
|---|---|
| `requisitarJson(endereco)` | Faz o `fetch` com tempo limite. Devolve `null` no 404 (busca sem resultado). |
| `criarErroDeConexao(erroFetch)` | Escolhe a mensagem de erro: tempo esgotado ou falta de conexão. |
| `normalizarPersonagem(bruto)` | Traduz e organiza os campos do personagem. |
| `buscarPersonagens({ nome, status, pagina })` | Busca uma página de personagens. Devolve `{ personagens, totalPaginas, totalResultados }`. |

### `js/interface.js`

| Função | O que faz |
|---|---|
| `definirStatus(elemento, texto, carregando)` | Escreve a mensagem de status e liga a bolinha de carregamento. |
| `exibirPersonagens(lista, aoSelecionar)` | Desenha os cartões na grade. |
| `atualizarPaginacao(pagina, totalPaginas)` | Atualiza o texto "Página X de Y" e desliga os botões nas pontas. |
| `mostrarDetalhes(personagem)` / `fecharDetalhes()` | Abre e fecha a seção de detalhes. |

### `js/principal.js`

| Função | O que faz |
|---|---|
| `aoEnviarBusca(evento)` | Roda ao enviar o formulário. Reinicia a busca na página 1. |
| `carregarPagina()` | Busca a página atual e mostra o resultado ou o erro. |
| `irParaPaginaAnterior()` / `irParaProximaPagina()` | Trocam de página. Ignoram cliques enquanto já está carregando. |

## Como alterar algo com segurança

- **Cores:** variáveis no começo de `css/estilo.css` (`--cor-destaque`, `--cor-fundo` etc.). Há versão para tema escuro.
- **Tempo limite da API:** `TEMPO_LIMITE_REQUISICAO_MS` em `js/configuracoes.js` (atualmente 10 segundos).
- **Traduções de status e gênero:** `STATUS_TRADUZIDOS` e `GENERO_TRADUZIDO` em `js/configuracoes.js`.
- **Opções do filtro de status:** as `<option>` do `<select id="select-status">` no `index.html`. Os valores (`alive`, `dead`, `unknown`) são os que a API aceita.
- **Campos novos do personagem:** adicione-os em `normalizarPersonagem` (campo da API → campo do site) e mostre-os em `criarConteudoDetalhes` (`js/interface.js`).

## Erros que aparecem para o usuário

| Situação | Mensagem |
|---|---|
| Sem internet | "Não foi possível conectar à API. Verifique sua internet." |
| API demora mais de 10 segundos | "A API demorou demais para responder. Tente de novo em instantes." |
| Muitas requisições (429) | "Muitas requisições seguidas. Aguarde alguns segundos e tente de novo." |
| Busca sem resultado | "Nenhum personagem encontrado. Tente outro nome ou filtro." |

## Testes feitos

- Sintaxe dos quatro arquivos JavaScript verificada.
- Consulta real à API: sem filtro (826 personagens, 42 páginas), filtro por nome e status, busca sem resultado e página inexistente.
- Ids usados no JavaScript conferidos com os ids do `index.html`.
- Não foi testado visualmente em um navegador.
