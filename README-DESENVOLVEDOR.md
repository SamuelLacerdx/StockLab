# StockLab — Guia do desenvolvedor

Este guia explica como o código da versão 1.5 (branch `mudancas`) está organizado. Para saber como usar o sistema, veja o [guia do usuário](README-CLIENTE.md).

## Como o projeto funciona

- O sistema é feito só com **HTML, CSS e JavaScript**. Não usa nenhum framework nem biblioteca.
- **Não tem servidor nem banco de dados.** Tudo fica salvo no navegador, usando o `localStorage`.
- O login também funciona só no navegador (veja a parte de [Segurança](#segurança)).

## Como rodar

Abra o `index.html` no Chrome ou no Edge.

Para entrar, use `admin@stocklab.com` e a senha `stocklab`.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | Tem todas as telas: login, menu, cada aba do sistema e as janelas (cadastro de produto, movimentação, funcionário e confirmação) |
| `styles.css` | O visual do sistema. A primeira linha é o CSS que veio da versão 1.4. O resto foi feito na 1.5 |
| `app.js` | Toda a lógica do sistema |
| `stocklab.md` | A análise do sistema e o plano da versão 1.5 |
| `LEIA-ME.txt` | As instruções que vieram com o sistema |

## Onde os dados ficam salvos

| Nome | Onde fica | O que guarda |
|---|---|---|
| `stocklab.demo.v14` | `localStorage` | Os produtos e as movimentações |
| `stocklab.users` | `localStorage` | As contas de usuário |
| `stocklab.session` | `sessionStorage` | Quem está logado. Apaga sozinho quando fecha a aba |

O nome `stocklab.demo.v14` não foi trocado para não perder os dados de quem já usava a versão 1.4.

### Como cada dado é guardado

```js
// produto
{ id, name, sku, category, price, stock, min, inactive }

// movimentação (guarda o NOME do produto, não o id)
{ id, product, type: "entrada" ou "saida", quantity, note, date }

// conta de usuário
{ user, name, email, password, role: "admin" ou "funcionario", blocked }
```

### Dados da versão antiga

Quando o sistema lê os dados salvos, ele completa o que está faltando:

- Produto sem estoque mínimo fica com mínimo 5 (função `minOf`, `app.js:195`).
- Conta sem e-mail recebe `<usuario>@stocklab.com`.
- Conta sem perfil vira administrador se o usuário for `admin`. Se não for, vira funcionário.

## Passo a passo do sistema

1. O `app.js` lê os dados salvos no navegador. Se não tiver nada, ele usa os dados de exemplo (`initialData()`).
2. A função `showApp(user)` (`app.js:720`) mostra a tela de login ou o sistema, dependendo se tem alguém logado.
3. A função `tab(name)` (`app.js:138`) troca a aba que aparece na tela e chama `render()`.
4. Cada ação (cadastrar, editar, movimentar...) muda os dados, salva no navegador com `persist()` ou `saveUsers()` e chama `render()` para atualizar a tela.

### Funções principais do `app.js`

| Função | Linha | O que faz |
|---|---|---|
| `minOf`, `isLow`, `status` | 195 | Vê o estoque mínimo e a situação do produto |
| `render` | 205 | Atualiza o painel e as outras telas |
| `filteredLow`, `renderLowStock` | 241 | Tela de Estoque baixo |
| `filtered`, `renderProducts` | 282 | Lista de produtos, com busca e filtros |
| `openProduct`, `saveProduct` | 322 | Cadastrar e editar produto |
| `askInactivate`, `setInactive` | 386 | Inativar (com confirmação) e reativar produto |
| `openMovement`, `saveMovement` | 401 | Entradas e saídas do estoque |
| `exportCsv`, `exportLowCsv`, `downloadCsv` | 462 | Exportar as listas em CSV para o Excel |
| `me`, `isAdmin` | 579 | Mostram quem está logado e se é administrador |
| `fillProfile`, `saveProfile` | 583 | Tela Meu perfil |
| `renderEmployees`, `openEmployee`, `saveEmployee`, `setBlocked` | 634 | Tela Funcionários |
| `showApp` | 720 | Troca entre a tela de login e o sistema |

## Regras do sistema

- **Situação do produto:** primeiro vê se está `Inativo`, depois `Sem estoque` (0), depois `Estoque baixo` (menos que o mínimo). Se não for nenhum desses, fica `Disponível`.
- **Saída:** tira a quantidade do estoque. Não deixa tirar mais do que tem.
- **Inativar** não apaga o produto, só marca `inactive: true`. Produto inativo não aparece no estoque baixo.
- **Permissões:** a função `isAdmin()` esconde os botões que o funcionário não pode usar. Ela também é verificada dentro das funções, para o funcionário não conseguir fazer a ação de outro jeito.
- **Sempre tem um administrador:** o admin logado não pode bloquear a própria conta nem tirar o próprio perfil de admin.
- Duas contas não podem ter o **mesmo e-mail**. A senha precisa ter pelo menos 6 caracteres.

## Segurança

O login serve só para demonstração:

- As senhas ficam salvas **sem criptografia** no navegador.
- Como tudo fica no navegador, qualquer pessoa que abrir o DevTools (F12) consegue mudar a própria conta para administrador.

Para usar de verdade, o login e as senhas precisariam ficar em um servidor.

## Bugs que ainda existem

| Onde | Problema | Como arrumar |
|---|---|---|
| `saveProduct()`, `app.js:361` | Quando edita o produto, o preço novo não é salvo | Colocar `p.price = price` |
| `render()`, `app.js:210` | O card Valor soma só os preços, sem multiplicar pela quantidade | Somar `p.price * p.stock` |
| Cadastro de produto | O código do produto é salvo do jeito que foi digitado. A 4.4 só arrumou a busca | Salvar com `sku.toUpperCase()` |
| Botões do topo | O funcionário consegue clicar em **Restaurar dados** e apagar tudo | Esconder o botão para quem não é admin |
| Movimentações | A movimentação guarda o nome do produto. Se o nome mudar, o histórico fica com o nome antigo | Guardar o `id` do produto |

## Como organizamos o repositório

- **Branches:** a `main` tem a versão 1.4 original. A `mudancas` tem a versão 1.5.
- **Commits:** começam com um emoji e o tipo da mudança:
  - `✨ feat:` quando é uma funcionalidade nova
  - `🐛 fix:` quando é uma correção
- Cada card do Trello virou um commit.
