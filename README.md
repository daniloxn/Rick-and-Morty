# Personagens de Rick and Morty

Um site simples onde você pode procurar os personagens da série **Rick and Morty**, filtrar por situação (vivo, morto ou desconhecido) e ver os detalhes de cada um.

---

## A ideia

Quem assiste à série sabe que existem muitos personagens, e nem sempre lembramos quem é quem. Este site resolve isso: você digita um nome ou escolhe uma situação, e a página mostra os personagens que combinam com a busca, com a foto e as principais informações.

Tudo acontece no próprio navegador. Não é preciso instalar nada nem criar conta.

---

## O que o site faz

- **Mostra os personagens** assim que a página abre, com foto, nome e uma etiqueta colorida indicando se o personagem está vivo, morto ou se a situação é desconhecida.
- **Busca por nome:** digite, por exemplo, "Rick" e aperte Buscar.
- **Filtra por situação:** escolha "Vivo", "Morto" ou "Desconhecido" antes de buscar.
- **Mostra muitos personagens de uma vez, em páginas:** a lista tem mais de 800 personagens, então ela é dividida em páginas. Use os botões **Anterior** e **Próxima** para navegar.
- **Mostra os detalhes:** ao clicar em "Ver detalhes", aparecem a espécie, o gênero, de onde o personagem veio, onde ele está agora e em quantos episódios ele aparece.
- **Avisa quando algo dá errado:** por exemplo, se não houver internet, se nenhum personagem combinar com a busca ou se o serviço demorar demais.

---

## De onde vêm as informações

As informações vêm da **Rick and Morty API**, um serviço gratuito e público que guarda os dados da série. Qualquer site pode pedir esses dados, e é isso que este projeto faz.

Documentação oficial da API: [rickandmortyapi.com/documentation](https://rickandmortyapi.com/documentation)

---

## Como o site busca os dados

Pense em um pedido feito pelo site a um serviço externo:

1. Você digita o nome ou escolhe a situação e clica em **Buscar**.
2. O site monta um pedido com o que você escolheu. Por exemplo: "me mande os personagens com 'rick' no nome que estejam mortos, primeira página".
3. A API recebe esse pedido e responde com os dados em um formato organizado (uma lista de personagens, com nome, foto, situação e assim por diante).
4. O site pega essa resposta, traduz os termos em inglês para o português (por exemplo, "Alive" vira "Vivo") e desenha os cartões na tela.

Se a API demorar mais de 10 segundos para responder, o site desiste e mostra uma mensagem avisando. Assim, a página não fica travada esperando para sempre.

---

## Como usar

1. Baixe ou clone este projeto.
2. Abra a pasta e dê **duplo clique** no arquivo `index.html`.
3. O site abre no navegador. Pronto, é só usar.

É necessário estar conectado à internet, porque os dados vêm da API.

---

## Organização dos arquivos

Para quem quiser entender ou mexer no código:

| Arquivo | Para que serve |
|---|---|
| `index.html` | A estrutura da página: o que aparece e onde. |
| `css/estilo.css` | As cores, o tamanho e a organização visual. |
| `js/configuracoes.js` | Valores fixos, como o endereço da API e as traduções. |
| `js/servicoRickAndMorty.js` | Faz os pedidos à API e organiza a resposta. |
| `js/interface.js` | Desenha os cartões, as mensagens e os detalhes na tela. |
| `js/principal.js` | Conecta os botões e a busca com as outras partes. |
| `DOCUMENTACAO.md` | Explicação técnica detalhada, para quem vai alterar o código. |

---

## Tecnologias usadas

- **HTML**: a estrutura da página.
- **CSS**: a aparência, incluindo o modo escuro, quando o computador está nesse tema.
- **JavaScript**: a lógica, como fazer a busca e mostrar os resultados.

Não há bibliotecas externas nem instalações: é tudo feito com essas três linguagens básicas da web.

---

## Autoria

Projeto acadêmico desenvolvido como trabalho da faculdade.
