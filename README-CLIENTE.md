# StockLab — Guia do usuário

Este guia mostra como usar o StockLab no dia a dia. Não precisa saber programação.

## 1. Como abrir o sistema

1. Abra a pasta do StockLab.
2. Clique duas vezes no arquivo **`index.html`**. Ele vai abrir no navegador (use o Chrome ou o Edge).
3. Vai aparecer a tela **Entrar**.

## 2. Como entrar (login)

Digite seu e-mail e sua senha e clique em **Entrar**.

No primeiro acesso, use a conta do administrador:

- **E-mail:** `admin@stocklab.com`
- **Senha:** `stocklab`

Se aparecer uma mensagem:

- **"E-mail ou senha inválidos"**: você digitou algo errado. Tente de novo.
- **"Seu acesso está bloqueado"**: o administrador bloqueou sua conta. Fale com ele.

Para sair, clique em **Sair**, no canto de cima. Se fechar a aba do navegador, vai precisar entrar de novo.

## 3. O que cada pessoa pode fazer

O sistema tem dois tipos de conta:

| O que dá para fazer | Administrador | Funcionário |
|---|:---:|:---:|
| Ver o painel, os produtos, o estoque baixo e as movimentações | ✅ | ✅ |
| Registrar entrada e saída de produtos | ✅ | ✅ |
| Cadastrar um produto novo | ✅ | ✅ |
| Editar um produto | ✅ | ❌ |
| Inativar ou reativar um produto | ✅ | ❌ |
| Mudar os próprios dados e a senha | ✅ | ✅ |
| Cadastrar funcionários e bloquear o acesso deles | ✅ | ❌ |

## 4. As telas do sistema

O menu fica do lado esquerdo.

### Visão geral
É um resumo da loja. Mostra quantos produtos tem, quantas unidades tem no estoque, quais produtos estão acabando e as últimas entradas e saídas.

### Produtos
É a lista de todos os produtos.

- **Cadastrar:** clique em **Novo produto** e preencha nome, código, categoria, preço, quantidade e **estoque mínimo**.
- **Procurar:** digite o nome ou o código na busca. Também dá para filtrar por categoria e por situação (Disponível, Estoque baixo ou Sem estoque).
- **Editar** (só o administrador): clique em **Editar** no produto.
- **Inativar** (só o administrador): clique em **Inativar**. O sistema pergunta "Tem certeza?". O produto não é apagado, ele só fica como **Inativo**. Para voltar, clique em **Reativar**.
- **Exportar:** o botão **Exportar CSV** baixa a lista para abrir no Excel.

### Estoque baixo
Mostra só os produtos que estão **abaixo do estoque mínimo**, ou seja, que precisam ser comprados. O número do lado do nome no menu mostra quantos produtos estão assim.

- Dá para buscar, filtrar por categoria e ordenar pela quantidade ou pelo nome.
- O botão **+ Registrar entrada** abre a tela de entrada daquele produto.
- O botão **Exportar CSV** baixa a lista de compras. A coluna **Faltam** mostra quantas unidades precisa comprar.

### Movimentações
É o histórico de tudo que entrou e saiu do estoque.

- Clique em **Registrar movimentação**. Escolha o produto, se é **Entrada** ou **Saída**, a quantidade e, se quiser, uma observação (exemplo: "Venda balcão").
- A **entrada** aumenta o estoque. A **saída** diminui.
- O sistema **não deixa** tirar mais unidades do que tem no estoque.

### Meu perfil
Aqui você muda seu nome, seu e-mail ou sua senha. Para trocar a senha, digite a senha atual e depois a nova duas vezes. A senha nova precisa ter pelo menos 6 caracteres.

### Funcionários (só o administrador)
Aqui o administrador controla quem pode entrar no sistema.

- **Novo funcionário:** coloque nome, e-mail, tipo de conta e uma senha com pelo menos 6 caracteres.
- **Editar:** muda os dados da pessoa. Se deixar a senha em branco, ela continua a mesma.
- **Bloquear / Liberar:** bloqueia ou libera a entrada da pessoa no sistema.
- O administrador não consegue bloquear a própria conta.

## 5. Situação de cada produto

| Situação | Quando aparece |
|---|---|
| **Disponível** | Tem a quantidade mínima ou mais |
| **Estoque baixo** | Tem menos que a quantidade mínima |
| **Sem estoque** | Não tem nenhuma unidade |
| **Inativo** | O administrador inativou o produto |

## 6. Cuidados

- **Os dados ficam salvos só no navegador deste computador.** Se abrir em outro computador ou em outro navegador, o sistema vai começar só com os dados de exemplo. Se limpar o histórico do navegador, os dados somem.
- O botão **Restaurar dados** apaga todos os produtos e movimentações e volta para os dados de exemplo. Cuidado ao usar.
- O login é só para demonstração. Ele não deixa os dados realmente protegidos.

## 7. Problemas que ainda existem

- Quando você edita um produto, o **preço** novo não é salvo.
- O card **Valor**, na Visão geral, soma só os preços. Ele não multiplica pela quantidade em estoque.
