# 1. Propósito do sistema

Sistema existente para controle de estoque para uma loja. Roda no navegador e os dados ficam salvos nele.

# 2. Funcionalidades

- 1. Criação de produto

- 2. Visualização de produto

- 3. Edição de produto

- 4. Exclusão de produto - Pode gerar problema pois exclui sem uma confirmação, e não inativa o produto.

- 5. Exportar tabela de itens em CSV

# 3. Usuários

- Gerente / Admin

- Funcionário 

## Situações que dificultariam o trabalho de quem usa o sistema

- Exclusão de item sem querer.

- Não conseguir ver rápido quais produtos estão com estoque baixo.

# 4. Pontos de Melhora

## 4.1. Confirmação antes de inativar/excluir produto

**Título:** Adicionar confirmação e opção de inativar produto antes da exclusão.

**Contexto e impacto:** Hoje o produto é excluído diretamente, sem etapa de confirmação nem alternativa de inativação. Afeta o gerente e expõe o processo ao risco de perda de dados por clique acidental.

**Tipo:** Melhoria.

**Prioridade e motivo:** Alta — exclusão sem confirmação é irreversível e pode causar perda de dados.

**Proposta:** Exibir diálogo de confirmação antes da ação e oferecer "inativar" como alternativa à exclusão.

## 4.2. Filtro de produtos por nível de estoque

**Título:** Adicionar filtro de listagem por situação de estoque (baixo, disponível, sem estoque).

**Contexto e impacto:** Hoje não há como filtrar os produtos pela situação do estoque, o que dificulta achar itens que precisam de reposição. Afeta o controle e nas compras.

**Tipo:** Melhoria.

**Prioridade e motivo:** Média — agiliza a reposição, mas não impede o uso atual do sistema.

**Proposta:** Incluir filtro com as opções "Estoque baixo", "Disponível" e "Sem estoque", com um limite mínimo configurável.

## 4.3. Página para estoque baixo, não apenas o alerta

**Título:** Criar uma página que liste os produtos com estoque baixo.

**Contexto e impacto:** Hoje o sistema só mostra um alerta de estoque baixo, sem uma lista com todos os produtos nessa situação. Isso dificulta planejar a reposição e afeta o gerente no controle e nas compras.

**Tipo:** Melhoria.

**Prioridade e motivo:** Média — facilita a reposição e evita falta de produto, mas o sistema continua funcionando sem ela.

**Proposta:** Criar uma página "Estoque baixo" com os produtos abaixo do mínimo, mostrando a quantidade atual e o mínimo de cada um, com opção de exportar a lista em CSV.

## 4.4. Tratativa do código do produto

**Título:** Fazer a busca achar o produto com letras maiúsculas ou minúsculas.

**Contexto e impacto:** Hoje a busca diferencia maiúsculas de minúsculas. Os códigos são salvos em maiúsculo (ex.: `ACE-202`), então quem digita `ace-202` não encontra nada. Com o nome acontece o mesmo: `mouse` não acha "Mouse sem fio Pro". A pessoa precisa digitar igualzinho ao cadastro, o que atrasa a consulta. Já no cadastro o código não é padronizado: ele é salvo do jeito que foi digitado.

**Tipo:** Correção.

**Prioridade e motivo:** Média — não impede o uso, mas gera retrabalho em uma tarefa frequente.

**Proposta:** Comparar a busca e os dados do produto sempre em minúsculo, para achar o produto pelo nome ou pelo código de qualquer jeito que for digitado. Depois, salvar o código sempre em maiúsculo no cadastro, para manter o padrão.

## 4.5. Saída de estoque não é subtraída

**Título:** Corrigir a movimentação de saída para subtrair do estoque.

**Contexto e impacto:** Hoje a movimentação só atualiza o estoque nas entradas. As saídas são registradas mas não diminuem a quantidade, então o estoque mostrado fica maior que o real. Afeta o gerente nas compras e o funcionário nas vendas, e pode causar falta de produto sem aviso.

**Tipo:** Correção.

**Prioridade e motivo:** Alta — o estoque exibido fica errado, o que compromete a principal função do sistema.

**Proposta:** Fazer a saída subtrair a quantidade do estoque e bloquear saídas maiores que o saldo disponível.

# 5. Backlog

![Backlog no Trello](image.png)

# 6. Versão 1.5

**Objetivo:** Deixar o estoque correto, evitar perda de dados e facilitar a reposição.

**Entra:** 4.5, 4.1 e 4.2. A 4.5 corrige o estoque errado, que é a principal função do sistema. A 4.1 evita perda de dados. A 4.2 é o maior ganho para o gerente na reposição.

**Fica de fora:** 4.3, que fica parecida com a 4.2 e pode vir depois, e 4.4, que não impede o uso e tem prioridade média.

## Cronograma

- 1. Corrigir saída de estoque (4.5) - [Samuel] - [48]h

- 2. Confirmação e inativação de produto (4.1) - [Samuel] - [78]h

- 3. Filtro por estoque (4.2) - [Samuel] - [24]h

Horas por integrante: [150]

## Recursos

Integrantes da equipe, VS Code, Chrome/Edge, Trello e GitHub, Claude.

## Risco

Produtos inativos aparecerem na listagem ou no CSV como ativos. Prevenção: testar a listagem e a exportação depois da mudança.

# 7. Perguntas para o cliente

- 1. A exclusão de produtos deve ser só do gerente?

- 2. Produtos inativos devem aparecer no CSV?

- 3. Qual quantidade define "estoque baixo"?

- 4. Uma saída maior que o estoque disponível deve ser bloqueada?


