// Principal: é o último script carregado. Liga os eventos (busca, paginação, detalhes)
// e coordena a API (servicoRickAndMorty.js) com a tela (interface.js).

// Página que está sendo mostrada e total de páginas da última busca.
let paginaAtual = 1;
let totalPaginas = 0;

// Filtros da última busca. Começam vazios, mostrando todos os personagens.
let filtroAtual = { nome: '', status: '' };

// Fica true enquanto uma página está sendo carregada, para evitar cliques repetidos.
let estaCarregando = false;

// Roda quando o formulário de busca é enviado (clique em "Buscar" ou tecla Enter).
// Recebe: o evento de envio do formulário.
async function aoEnviarBusca(evento) {
  // Impede o recarregamento da página, que é o comportamento padrão de um formulário.
  evento.preventDefault();

  filtroAtual = {
    nome: elementosTela.campoNome.value.trim(),
    status: elementosTela.selectStatus.value,
  };
  paginaAtual = 1;
  await carregarPagina();
}

// Busca a página atual com os filtros atuais e mostra o resultado na tela.
// Se der erro, mostra a mensagem na área de status.
async function carregarPagina() {
  estaCarregando = true;
  fecharDetalhes();
  definirStatus(elementosTela.statusBusca, 'Buscando personagens...', true);

  try {
    const resultado = await buscarPersonagens({ ...filtroAtual, pagina: paginaAtual });
    totalPaginas = resultado.totalPaginas;

    exibirPersonagens(resultado.personagens, aoSelecionarPersonagem);
    atualizarPaginacao(paginaAtual, totalPaginas);
    definirStatus(elementosTela.statusBusca, montarMensagemResultado(resultado));
  } catch (erroBusca) {
    limparPersonagens();
    totalPaginas = 0;
    atualizarPaginacao(1, 0);
    definirStatus(elementosTela.statusBusca, `Erro ao buscar: ${erroBusca.message}`);
  } finally {
    estaCarregando = false;
  }
}

// Escreve a frase de resultado que aparece acima dos cartões.
// Recebe: o resultado devolvido por buscarPersonagens. Devolve: um texto em português.
function montarMensagemResultado(resultado) {
  if (resultado.totalResultados === 0) {
    return 'Nenhum personagem encontrado. Tente outro nome ou filtro.';
  }

  return `${resultado.totalResultados} personagem(ns) encontrado(s). Página ${paginaAtual} de ${resultado.totalPaginas}.`;
}

// Roda quando o usuário clica em "Ver detalhes" em um cartão.
// Recebe: o personagem escolhido (formato da interface).
function aoSelecionarPersonagem(personagem) {
  mostrarDetalhes(personagem);
}

// Roda quando o usuário clica em "Anterior".
async function irParaPaginaAnterior() {
  if (estaCarregando) {
    return;
  }

  paginaAtual -= 1;
  await carregarPagina();
}

// Roda quando o usuário clica em "Próxima".
async function irParaProximaPagina() {
  if (estaCarregando) {
    return;
  }

  paginaAtual += 1;
  await carregarPagina();
}

// Liga os eventos da página às funções acima.
elementosTela.formularioBusca.addEventListener('submit', aoEnviarBusca);
elementosTela.botaoAnterior.addEventListener('click', irParaPaginaAnterior);
elementosTela.botaoProxima.addEventListener('click', irParaProximaPagina);
elementosTela.botaoFecharDetalhes.addEventListener('click', fecharDetalhes);

// Ao abrir o site, já mostra a primeira página de personagens sem filtro.
carregarPagina();
