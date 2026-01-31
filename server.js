const express = require('express')
const path = require('path')
const app = express()

// Servir arquivos estáticos
app.use(express.static('public'))

// Rotas limpas (sem .html) - conforme especificação do desafio
app.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.get('/recuperar-senha', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'recuperar.html'))
})

app.get('/cadastro', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'cadastro.html'))
})

app.get('/tarefas', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'tarefas.html'))
})

app.get('/usuarios', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'usuarios.html'))
})

app.get('/produtos', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'produtos.html'))
})

app.get('/carrinho', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'carrinho.html'))
})

app.get('/painel', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'painel.html'))
})

// Rota raiz redireciona para login
app.get('/', (req, res) => {
  res.redirect('/login')
})

app.listen(3000, () => {
  console.log('App rodando em http://localhost:3000')
})