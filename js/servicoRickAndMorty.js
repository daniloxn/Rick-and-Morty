// Serviço da API: é o único arquivo que faz requisições à internet (API Rick and Morty).
// Pega a resposta bruta da API e transforma no formato que a interface usa.
// Este arquivo NÃO mexe na página (não cria nem altera elementos do DOM).

// Erro próprio para falhas da API. A mensagem já vem em português, pronta para o usuário ler.
class ErroApi extends Error {
  constructor(mensagemParaUsuario) {
    super(mensagemParaUsuario);
    this.name = 'ErroApi';
  }
}

// Transforma a falha do fetch em um ErroApi com a mensagem certa.
// Se o tempo de espera estourou, avisa que a API demorou; senão, assume falta de conexão.
// Recebe: o erro lançado pelo fetch. Devolve: um ErroApi.
function criarErroDeConexao(erroFetch) {
  if (erroFetch.name === 'TimeoutError') {
    return new ErroApi('A API demorou demais para responder. Tente de novo em instantes.');
  }

  return new ErroApi('Não foi possível conectar à API. Verifique sua internet.');
}

// Faz uma requisição GET e devolve o JSON já convertido.
// Devolve null quando a API responde 404: é o jeito dela dizer "nada aqui",
// que acontece quando uma busca não tem resultados.
async function requisitarJson(enderecoCompleto) {
  let respostaHttp;

  try {
    // AbortSignal.timeout cancela a requisição depois de TEMPO_LIMITE_REQUISICAO_MS.
    respostaHttp = await fetch(enderecoCompleto, {
      signal: AbortSignal.timeout(TEMPO_LIMITE_REQUISICAO_MS),
    });
  } catch (erroFetch) {
    throw criarErroDeConexao(erroFetch);
  }

  if (respostaHttp.status === 404) {
    return null;
  }

  if (respostaHttp.status === 429) {
    throw new ErroApi('Muitas requisições seguidas. Aguarde alguns segundos e tente de novo.');
  }

  if (!respostaHttp.ok) {
    throw new ErroApi(`A API respondeu com erro ${respostaHttp.status}.`);
  }

  return respostaHttp.json();
}

// Converte um personagem vindo da API (formato bruto) para o formato usado pela interface.
// Campos da API: id, name, status, species, gender, origin.name, location.name, image, episode.
function normalizarPersonagem(personagemBruto) {
  const statusBruto = personagemBruto.status ?? 'unknown';

  return {
    id: personagemBruto.id,
    nome: personagemBruto.name,
    status: STATUS_TRADUZIDOS[statusBruto] ?? 'Desconhecido',
    // Versão em minúsculas do status, usada para escolher a cor da etiqueta (ex.: "alive").
    statusChave: statusBruto.toLowerCase(),
    especie: personagemBruto.species || 'Não informada',
    genero: GENERO_TRADUZIDO[personagemBruto.gender] ?? 'Desconhecido',
    origem: personagemBruto.origin?.name || 'Desconhecida',
    localizacao: personagemBruto.location?.name || 'Desconhecida',
    imagem: personagemBruto.image,
    // A API devolve a lista de links dos episódios; contamos quantos são.
    quantidadeEpisodios: personagemBruto.episode?.length ?? 0,
  };
}

// Busca personagens pelo nome e/ou status, uma página por vez (a API traz 20 por página).
// Recebe: { nome, status, pagina }. nome e status podem ser texto vazio (sem filtro).
// Devolve: { personagens, totalPaginas, totalResultados }. Lista vazia se não houver resultados.
async function buscarPersonagens({ nome, status, pagina }) {
  const parametrosBusca = new URLSearchParams({ page: pagina });

  if (nome) {
    parametrosBusca.set('name', nome);
  }

  if (status) {
    parametrosBusca.set('status', status);
  }

  const corpoResposta = await requisitarJson(`${URL_BASE_API}/character?${parametrosBusca}`);

  if (corpoResposta === null) {
    return { personagens: [], totalPaginas: 0, totalResultados: 0 };
  }

  return {
    personagens: corpoResposta.results.map(normalizarPersonagem),
    totalPaginas: corpoResposta.info.pages,
    totalResultados: corpoResposta.info.count,
  };
}
