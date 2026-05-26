# 🚀 MyTasks

Sistema de gerenciamento de tarefas desenvolvido com Next.js, TypeScript e TailwindCSS.

O projeto permite criar, editar, excluir e filtrar tarefas, além de possuir dark mode, modal de confirmação e notificações toast.

---

# ✨ Funcionalidades

✅ Criar tarefas
✅ Editar tarefas
✅ Excluir tarefas
✅ Modal de confirmação
✅ Toast de sucesso e erro
✅ Filtro por status
✅ Dark Mode
✅ Persistência com localStorage
✅ Componentização
✅ Tipagem com TypeScript
✅ Responsividade

---

# Projeto em deploy

preview: https://task-app-weld-theta.vercel.app/

---

# 🛠️ Tecnologias utilizadas

* Next.js
* React
* TypeScript
* TailwindCSS
* PostCSS
* Sonner

---

# 📂 Estrutura do projeto

```txt
src/
│
├── app/
│   ├── create/
│   ├── edit/[id]/
│   ├── page.tsx
│   └── layout.tsx
│
├── components/
│   ├── Button.tsx
│   ├── ModalConfirm.tsx
│   ├── Navbar.tsx
│   ├── TaskCard.tsx
│   ├── TaskForm.tsx
│   └── TaskList.tsx
│
├── context/
│   └── ThemeContext.tsx
│
└── styles/
```

---

# 📦 Instalação

Clone o projeto:

```bash
git clone https://github.com/seu-usuario/my-tasks.git
```

Entre na pasta:

```bash
cd my-tasks
```

Instale as dependências:

```bash
npm install
```

---

# ▶️ Executando o projeto

```bash
npm run dev
```

Abra no navegador:

```txt
http://localhost:3000
```

---

# 📋 Funcionalidades do CRUD

## Criar tarefa

O usuário pode cadastrar:

* título
* descrição
* status

---

## Editar tarefa

Permite atualizar:

* título
* descrição
* status

---

## Excluir tarefa

Antes de excluir:

* abre modal de confirmação

---

# 🌙 Dark Mode

O sistema possui alternância entre:

* tema claro
* tema escuro

Utilizando:

* Context API
* TailwindCSS dark mode

---

# 🔎 Filtro de tarefas

Filtro disponível por:

* Todas
* Pendente
* Importante
* Urgente

---

# 💾 Persistência

As tarefas ficam salvas no:

```txt
localStorage
```

Mesmo recarregando a página.

---

# 📚 Aprendizados do projeto

Durante o desenvolvimento foram praticados:

✅ React Hooks
✅ useState
✅ useEffect
✅ useContext
✅ Componentização
✅ Props
✅ Tipagem com TypeScript
✅ Rotas dinâmicas do Next.js
✅ CRUD completo
✅ Renderização condicional
✅ LocalStorage
✅ TailwindCSS
✅ Dark Mode
✅ Context API

# 👨‍💻 Autor

Desenvolvido por João utilizando:

* Next.js
* TypeScript
* TailwindCSS
