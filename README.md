# 🚀 QA Demo App

> ⚠️ **Projeto em Desenvolvimento** - Esta aplicação está sendo desenvolvida como base para implementação e prática de diferentes tipos de testes.

## 📋 Sobre o Projeto

Esta é uma aplicação web simples desenvolvida para servir como ambiente de testes. O objetivo é fornecer uma plataforma com funcionalidades comuns encontradas em sistemas reais, permitindo a prática de:

- ✅ Testes End-to-End (E2E)
- ✅ Testes de Interface (UI)
- ✅ Testes de Integração
- ✅ Automação com Cypress, Playwright, Robot
- ✅ BDD com Cucumber/Gherkin

## 🛠️ Tecnologias Atuaiss

- **Backend:** Node.js + Express
- **Frontend:** HTML, CSS, JavaScript (Vanilla)
- **Testes:** Cypress + Cucumber

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/LucaPr91/qa-demo-app.git

# Entre na pasta do projeto
cd qa-demo-app

# Instale as dependências
npm install

# Inicie o servidor
npm start
```

A aplicação estará disponível em: `http://localhost:3000`

## 🗂️ Estrutura do Projeto

```
qa-demo-app/
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   ├── index.html        # Login
│   ├── cadastro.html     # Cadastro de usuário
│   ├── recuperar.html    # Recuperação de senha
│   ├── tarefas.html      # Lista de tarefas
│   ├── usuarios.html     # Lista de usuários
│   ├── produtos.html     # Catálogo de produtos
│   ├── carrinho.html     # Carrinho de compras
│   └── painel.html       # Painel de controle
├── server.js
├── package.json
└── README.md
```

## 🔗 Rotas Disponíveis

| Rota | Descrição |
|------|-----------|
| `/login` | Tela de login |
| `/cadastro` | Cadastro de novo usuário |
| `/recuperar-senha` | Recuperação de senha |
| `/tarefas` | Gerenciamento de tarefas |
| `/usuarios` | Lista de usuários com filtro |
| `/produtos` | Catálogo de produtos |
| `/carrinho` | Carrinho de compras |
| `/painel` | Painel de controle (após login) |

## 🎯 Funcionalidades para Testes

### Autenticação
- Login com validação de credenciais
- Mensagem de erro para credenciais inválidas
- Redirecionamento após login bem-sucedido
- Recuperação de senha por e-mail

### Cadastro
- Formulário com validação de campos
- Validação de e-mail
- Validação de senha (mínimo 6 caracteres)

### Tarefas
- Adicionar novas tarefas
- Excluir tarefas existentes
- Marcar tarefas como concluídas

### Usuários
- Listagem de usuários
- Filtro de busca por nome (pressione Enter)

### Carrinho de Compras
- Adicionar produtos ao carrinho
- Remover produtos do carrinho
- Contador de itens atualizado
- Persistência via localStorage

## 🆔 Seletores para Testes

| Elemento | Seletor |
|----------|---------|
| Campo usuário | `#usuario` |
| Campo senha | `#senha` |
| Campo e-mail recuperação | `#email-recuperacao` |
| Campo nome | `#nome` |
| Campo e-mail | `#email` |
| Campo filtro usuários | `#filtro-nome` |
| Contador carrinho | `#contador-carrinho` |
| Lista de tarefas | `#lista-tarefas` |
| Lista de usuários | `#lista-usuarios` |
| Mensagens | `#mensagem` |

## 📝 Mensagens Esperadas

| Ação | Mensagem |
|------|----------|
| Login inválido | "Usuário ou senha inválidos." |
| Recuperação de senha | "Um link de recuperação foi enviado para seu e-mail." |
| Cadastro com sucesso | "Cadastro realizado com sucesso." |
| Exclusão de tarefa | "Tarefa excluída" |

## 🧪 Projeto de Testes

Os testes automatizados estão em um projeto separado: `qa-cypress`

```bash
cd qa-cypress
npm install
npm run cypress:open  # Modo interativo
npm run cypress:run   # Modo headless
```

## 📄 Licença

Este projeto é destinado exclusivamente para fins educacionais e de prática em testes de software.

---

**Status:** 🟡 Em Desenvolvimento
