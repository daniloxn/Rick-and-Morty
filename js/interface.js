// Interface: tudo que mexe na página (cria cartões, mostra mensagens, abre e fecha os detalhes).
// Este arquivo NÃO faz chamadas à API; ele só mostra o que recebe.

// Referências aos elementos do index.html. Os ids são os mesmos do HTML:
// se um id mudar lá, mude aqui também.
const elementosTela = {
  formularioBusca: document.querySelector('#formulario-busca'),
  campoNome: document.querySelector('#campo-nome'),
  selectStatus: document.querySelector('#select-status'),
  statusBusca: document.querySelector('#status-busca'),
  listaPersonagens: document.querySelector('#lista-personagens'),
  paginacao: document.querySelector('#paginacao'),
  botaoAnterior: document.querySelector('#botao-anterior'),
  botaoProxima: document.querySelector('#botao-proxima'),
  textoPagina: document.querySelector('#texto-pagina'),
  secaoDetalhes: document.querySelector('#secao-detalhes'),
  tituloDetalhes: document.querySelector('#titulo-detalhes'),
  conteudoDetalhes: document.querySelector('#conteudo-detalhes'),
  botaoFecharDetalhes: document.querySelector('#botao-fechar-detalhes'),
};

// Escreve um texto em uma área de status e liga ou desliga o indicador de carregamento.
// Recebe: o elemento de status, o texto e se está carregando (true/false).
function definirStatus(elementoStatus, textoStatus, estaCarregando = false) {
  elementoStatus.textContent = textoStatus;
  // A classe "carregando" faz aparecer a bolinha girando (veja estilo.css).
  elementoStatus.classList.toggle('carregando', estaCarregando);
}

// Remove todos os cartões da lista de personagens.
function limparPersonagens() {
  elementosTela.listaPersonagens.replaceChildren();
}

// Cria o cartão de um personagem: foto, nome, etiqueta de status e botão "Ver detalhes".
// Recebe: o personagem (formato da interface) e a função que roda ao clicar no botão.
// Devolve: o elemento <article> pronto para ser colocado na página.
function criarCartaoPersonagem(personagem, aoSelecionarPersonagem) {
  const cartao = document.createElement('article');
  cartao.className = 'cartao';

  const imagem = document.createElement('img');
  imagem.src = personagem.imagem;
  imagem.alt = `Foto de ${personagem.nome}`;
  imagem.loading = 'lazy';

  const nome = document.createElement('h3');
  nome.textContent = personagem.nome;

  // A classe muda conforme o status (status-alive, status-dead, status-unknown) para mudar a cor.
  const etiquetaStatus = document.createElement('span');
  etiquetaStatus.className = `etiqueta-status status-${personagem.statusChave}`;
  etiquetaStatus.textContent = personagem.status;

  const botaoDetalhes = document.createElement('button');
  botaoDetalhes.type = 'button';
  botaoDetalhes.className = 'botao-secundario';
  botaoDetalhes.textContent = 'Ver detalhes';
  botaoDetalhes.addEventListener('click', () => aoSelecionarPersonagem(personagem));

  cartao.append(imagem, nome, etiquetaStatus, botaoDetalhes);
  return cartao;
}

// Mostra a lista de personagens. Apaga a lista anterior antes de desenhar a nova.
// Recebe: a lista de personagens e a função que roda quando um personagem é escolhido.
function exibirPersonagens(listaPersonagens, aoSelecionarPersonagem) {
  limparPersonagens();

  const cartoes = listaPersonagens.map((personagem) => criarCartaoPersonagem(personagem, aoSelecionarPersonagem));
  elementosTela.listaPersonagens.append(...cartoes);
}

// Atualiza o texto "Página X de Y" e liga ou desliga os botões Anterior e Próxima.
// Recebe: a página atual e o total de páginas (0 quando não há resultados).
function atualizarPaginacao(paginaAtual, totalPaginas) {
  elementosTela.paginacao.hidden = totalPaginas === 0;
  elementosTela.textoPagina.textContent = `Página ${paginaAtual} de ${totalPaginas}`;
  elementosTela.botaoAnterior.disabled = paginaAtual <= 1;
  elementosTela.botaoProxima.disabled = paginaAtual >= totalPaginas;
}

// Cria uma linha de texto com um rótulo em negrito, como "Origem: Earth (C-137)".
// Recebe: o rótulo e o valor. Devolve: um elemento <p>.
function criarLinhaDetalhe(rotulo, valor) {
  const linha = document.createElement('p');
  const rotuloNegrito = document.createElement('strong');
  rotuloNegrito.textContent = `${rotulo}: `;

  linha.append(rotuloNegrito, valor);
  return linha;
}

// Monta o conteúdo da seção de detalhes: foto ao lado das informações.
// Recebe: o personagem escolhido. Devolve: um <div> pronto para a página.
function criarConteudoDetalhes(personagem) {
  const bloco = document.createElement('div');
  bloco.className = 'detalhes-personagem';

  const imagem = document.createElement('img');
  imagem.src = personagem.imagem;
  imagem.alt = `Foto de ${personagem.nome}`;

  const informacoes = document.createElement('div');
  const nome = document.createElement('h3');
  nome.textContent = personagem.nome;

  informacoes.append(
    nome,
    criarLinhaDetalhe('Status', personagem.status),
    criarLinhaDetalhe('Espécie', personagem.especie),
    criarLinhaDetalhe('Gênero', personagem.genero),
    criarLinhaDetalhe('Origem', personagem.origem),
    criarLinhaDetalhe('Localização atual', personagem.localizacao),
    criarLinhaDetalhe('Aparições em episódios', String(personagem.quantidadeEpisodios)),
  );

  bloco.append(imagem, informacoes);
  return bloco;
}

// Mostra a seção de detalhes com as informações do personagem e move o foco para ela.
// Recebe: o personagem escolhido.
function mostrarDetalhes(personagem) {
  elementosTela.conteudoDetalhes.replaceChildren(criarConteudoDetalhes(personagem));
  elementosTela.secaoDetalhes.hidden = false;
  // O foco vai para o título, para quem usa teclado ou leitor de tela perceber a mudança.
  elementosTela.tituloDetalhes.focus();
}

// Esconde a seção de detalhes.
function fecharDetalhes() {
  elementosTela.secaoDetalhes.hidden = true;
}
