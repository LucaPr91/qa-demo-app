// ===== CARRINHO DE COMPRAS =====
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || []

function atualizarContador() {
  const contadores = document.querySelectorAll('#contador-carrinho')
  contadores.forEach(el => {
    el.innerText = carrinho.length
  })
}

function atualizarCarrinhoUI() {
  const lista = document.getElementById('lista-carrinho')
  const vazio = document.getElementById('carrinho-vazio')
  const summary = document.getElementById('cart-summary')
  const totalEl = document.getElementById('total-carrinho')
  
  if (!lista) return
  
  lista.innerHTML = ''
  
  if (carrinho.length === 0) {
    if (vazio) vazio.style.display = 'block'
    if (summary) summary.style.display = 'none'
    return
  }
  
  if (vazio) vazio.style.display = 'none'
  if (summary) summary.style.display = 'block'
  
  let total = 0
  carrinho.forEach((item, index) => {
    total += item.preco
    const li = document.createElement('li')
    li.className = 'cart-item'
    li.innerHTML = `
      <div class="item-info">
        <span class="item-icon">📦</span>
        <div class="item-details">
          <h4>${item.nome}</h4>
          <span>R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
        </div>
      </div>
      <button class="btn-danger" onclick="removerCarrinho(${index})">Remover</button>
    `
    lista.appendChild(li)
  })
  
  if (totalEl) {
    totalEl.innerText = total.toFixed(2).replace('.', ',')
  }
}

function adicionarCarrinho(nome, preco) {
  carrinho.push({ nome, preco })
  localStorage.setItem('carrinho', JSON.stringify(carrinho))
  atualizarContador()
  mostrarMensagem('Produto adicionado ao carrinho!', 'success')
}

function removerCarrinho(index) {
  carrinho.splice(index, 1)
  localStorage.setItem('carrinho', JSON.stringify(carrinho))
  atualizarContador()
  atualizarCarrinhoUI()
  mostrarMensagem('Produto removido do carrinho', 'info')
}

function finalizarCompra() {
  if (carrinho.length === 0) {
    mostrarMensagem('Seu carrinho está vazio!', 'warning')
    return
  }
  carrinho = []
  localStorage.setItem('carrinho', JSON.stringify(carrinho))
  atualizarContador()
  atualizarCarrinhoUI()
  mostrarMensagem('🎉 Compra finalizada com sucesso!', 'success')
}

// ===== AUTENTICAÇÃO =====
function login() {
  const usuario = document.getElementById('usuario').value
  const senha = document.getElementById('senha').value
  
  if (!usuario || !senha) {
    mostrarMensagem('Por favor, preencha todos os campos', 'warning')
    return
  }
  
  // Simular validação de credenciais
  if (usuario === 'usuario_invalido' || senha === 'senha_invalida') {
    mostrarMensagem('Usuário ou senha inválidos.', 'error')
    return
  }
  
  mostrarMensagem('✅ Login realizado com sucesso!', 'success')
  
  // Redirecionar para o Painel de Controle após login bem-sucedido
  setTimeout(() => {
    window.location.href = '/painel'
  }, 1000)
}

function recuperarSenha() {
  const email = document.getElementById('email-recuperacao').value
  
  if (!email) {
    mostrarMensagem('Por favor, digite seu e-mail', 'warning')
    return
  }
  
  if (!validarEmail(email)) {
    mostrarMensagem('Por favor, digite um e-mail válido', 'error')
    return
  }
  
  mostrarMensagem('Um link de recuperação foi enviado para seu e-mail.', 'success')
}

function cadastrar() {
  const nome = document.getElementById('nome').value
  const email = document.getElementById('email').value
  const senha = document.getElementById('senha').value
  
  if (!nome || !email || !senha) {
    mostrarMensagem('Por favor, preencha todos os campos', 'warning')
    return
  }
  
  if (!validarEmail(email)) {
    mostrarMensagem('Por favor, digite um e-mail válido', 'error')
    return
  }
  
  if (senha.length < 6) {
    mostrarMensagem('A senha deve ter pelo menos 6 caracteres', 'error')
    return
  }
  
  mostrarMensagem('Cadastro realizado com sucesso.', 'success')
}

// ===== TAREFAS =====
function adicionarTarefa() {
  const input = document.getElementById('nova-tarefa')
  const texto = input.value.trim()
  
  if (!texto) {
    mostrarMensagem('Digite uma tarefa', 'warning')
    return
  }
  
  const lista = document.getElementById('lista-tarefas')
  const vazio = document.getElementById('tarefas-vazio')
  
  if (vazio) vazio.style.display = 'none'
  
  const li = document.createElement('li')
  li.className = 'task-item'
  li.innerHTML = `
    <div class="task-content">
      <input type="checkbox" onchange="toggleTarefa(this)" />
      <span>${texto}</span>
    </div>
    <button class="btn-danger" onclick="excluirTarefa(this)">Excluir</button>
  `
  lista.appendChild(li)
  
  input.value = ''
  mostrarMensagem('✅ Tarefa adicionada!', 'success')
}

function excluirTarefa(botao) {
  botao.closest('.task-item').remove()
  verificarListaTarefas()
  mostrarMensagem('Tarefa excluída', 'info')
}

function toggleTarefa(checkbox) {
  const taskItem = checkbox.closest('.task-item')
  if (checkbox.checked) {
    taskItem.classList.add('completed')
  } else {
    taskItem.classList.remove('completed')
  }
}

function verificarListaTarefas() {
  const lista = document.getElementById('lista-tarefas')
  const vazio = document.getElementById('tarefas-vazio')
  
  if (lista && vazio) {
    vazio.style.display = lista.children.length === 0 ? 'block' : 'none'
  }
}

// ===== USUÁRIOS =====
function filtrarUsuarios() {
  const filtro = document.getElementById('filtro-nome')
  if (!filtro) return
  
  const termo = filtro.value.toLowerCase()
  document.querySelectorAll('#lista-usuarios .user-item').forEach(li => {
    const nome = li.querySelector('.user-info h4')?.innerText.toLowerCase() || ''
    const email = li.querySelector('.user-info span')?.innerText.toLowerCase() || ''
    li.style.display = (nome.includes(termo) || email.includes(termo)) ? 'flex' : 'none'
  })
}

// ===== UTILITÁRIOS =====
function mostrarMensagem(texto, tipo = 'info') {
  const mensagem = document.getElementById('mensagem')
  if (!mensagem) return
  
  mensagem.className = `message ${tipo}`
  mensagem.innerText = texto
  mensagem.style.display = 'block'
  
  setTimeout(() => {
    mensagem.style.display = 'none'
  }, 4000)
}

function validarEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
  // Atualizar contador do carrinho
  atualizarContador()
  atualizarCarrinhoUI()
  
  // Configurar filtro de usuários
  const filtro = document.getElementById('filtro-nome')
  if (filtro) {
    filtro.addEventListener('keyup', filtrarUsuarios)
  }
  
  // Configurar input de nova tarefa
  const novaTarefa = document.getElementById('nova-tarefa')
  if (novaTarefa) {
    novaTarefa.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') {
        adicionarTarefa()
      }
    })
  }
  
  // Verificar tarefas completadas
  document.querySelectorAll('.task-item input[type="checkbox"]:checked').forEach(checkbox => {
    checkbox.closest('.task-item').classList.add('completed')
  })
})