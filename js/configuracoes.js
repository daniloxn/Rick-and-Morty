// Configurações: os valores fixos do site ficam aqui, para ser fácil mudar algo
// sem procurar pelo código inteiro.

// Endereço base da API Rick and Morty. Todas as requisições começam por este endereço.
const URL_BASE_API = 'https://rickandmortyapi.com/api';

// Tempo máximo, em milissegundos, que esperamos a API responder (10 segundos).
// Sem esse limite, a mensagem "Buscando..." poderia ficar travada para sempre.
const TEMPO_LIMITE_REQUISICAO_MS = 10000;

// A API envia o status em inglês ("Alive"). Esta tabela traduz para o português.
const STATUS_TRADUZIDOS = {
  Alive: 'Vivo',
  Dead: 'Morto',
  unknown: 'Desconhecido',
};

// A API envia o gênero em inglês. Esta tabela traduz para o português.
const GENERO_TRADUZIDO = {
  Male: 'Masculino',
  Female: 'Feminino',
  Genderless: 'Sem gênero',
  unknown: 'Desconhecido',
};
