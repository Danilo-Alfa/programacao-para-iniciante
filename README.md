# 🚀 Aprenda a Programar - Plataforma de Ensino HTML & CSS

Uma plataforma completa e interativa para aprender HTML e CSS do zero, com design moderno, responsivo e sistema de acompanhamento de progresso.

**✨ Refatorado em TypeScript com arquitetura componentizada!**

![Next.js](https://img.shields.io/badge/Next.js-14.2.5-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.4-38bdf8)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- 📚 **20+ Lições Completas** - Conteúdo progressivo do básico ao avançado
- 🎯 **Sistema de Progresso** - Acompanhe seu aprendizado em tempo real
- 💻 **Exemplos de Código** - Snippets práticos em todas as lições
- 📱 **Totalmente Responsivo** - Funciona perfeitamente em mobile, tablet e desktop
- 🎨 **Design Moderno** - Interface limpa e profissional com gradientes e animações
- ⚡ **Performance** - Otimizado com Next.js 14 e App Router
- 🌙 **Sticky Navigation** - Menu lateral fixo para navegação fácil

## 📋 Conteúdo do Curso

### 🌐 Introdução à Programação Web (3 lições)

- O que é um Site?
- Frontend vs Backend
- Como a Web Funciona?

### 📝 HTML - A Estrutura (7 lições)

- O que é HTML?
- Estrutura Básica
- Tags Essenciais de Texto
- Links e Imagens
- Listas
- Div e Span
- Formulários Básicos

### 🎨 CSS - O Estilo (8 lições)

- O que é CSS?
- Formas de Adicionar CSS
- Seletores Básicos
- Cores
- Box Model
- Display e Posicionamento
- Flexbox
- Responsividade

### 🚀 Próximos Passos (2 lições)

- Como Praticar
- Recursos para Continuar

## 🛠️ Tecnologias Utilizadas

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática para código mais seguro
- **React 18** - Biblioteca JavaScript
- **Tailwind CSS 3** - Framework CSS utility-first
- **Lucide React** - Ícones modernos e elegantes
- **PostCSS** - Processamento de CSS
- **Custom Hooks** - Lógica reutilizável (useLessons, useSection, useSidebar)

## 📦 Instalação

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Passo a Passo

1. **Clone ou extraia o projeto**

```bash
cd aprenda-programar-nextjs
```

2. **Instale as dependências**

```bash
npm install
# ou
yarn install
```

3. **Execute o servidor de desenvolvimento**

```bash
npm run dev
# ou
yarn dev
```

4. **Abra no navegador**

```
http://localhost:3000
```

## 🚀 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Executar versão de produção
npm run start

# Lint do código
npm run lint
```

## 📁 Estrutura do Projeto

```
aprenda-programar-nextjs/
├── app/                    # App Router do Next.js
│   ├── layout.tsx         # Layout principal (TypeScript)
│   ├── page.tsx           # Página principal (TypeScript)
│   └── globals.css        # Estilos globais e Tailwind
├── components/            # Componentes React (TypeScript)
│   ├── layout/           # Componentes de layout
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── NavigationContent.tsx
│   │   └── index.ts
│   ├── lessons/          # Componentes de lições
│   │   ├── LessonCard.tsx
│   │   ├── SectionHeader.tsx
│   │   └── index.ts
│   └── ui/               # Componentes UI reutilizáveis
│       ├── Footer.tsx
│       └── index.ts
├── data/                  # Dados da aplicação
│   └── sections.ts       # Conteúdo das lições
├── hooks/                 # Custom Hooks
│   ├── useLessons.ts     # Gerencia lições completadas
│   ├── useSection.ts     # Gerencia seção ativa
│   ├── useSidebar.ts     # Gerencia estado do sidebar
│   └── index.ts
├── types/                 # Definições TypeScript
│   └── index.ts          # Interfaces e tipos
├── public/                # Arquivos estáticos
├── .gitignore            # Arquivos ignorados pelo Git
├── next.config.js        # Configuração do Next.js
├── package.json          # Dependências e scripts
├── postcss.config.js     # Configuração do PostCSS
├── tailwind.config.js    # Configuração do Tailwind
├── tsconfig.json         # Configuração do TypeScript
└── README.md            # Este arquivo
```

## 🎨 Customização

### Alterar Cores

Edite `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      primary: {
        // Suas cores personalizadas
      }
    }
  }
}
```

### Adicionar Novas Lições

Edite `data/sections.ts` e adicione no objeto `sections`:

```typescript
{
  id: 'nova-licao',
  title: 'Título da Lição',
  content: 'Conteúdo...',
  example: '<código aqui>' // ou null
}
```

### Criar Novos Componentes

1. Crie o componente na pasta apropriada em `components/`
2. Use TypeScript e importe os tipos de `@/types`
3. Exporte o componente no `index.ts` da pasta
4. Importe usando `@/components/...`

### Modificar Estilos

Os estilos principais estão em:

- `app/globals.css` - Estilos globais
- Componentes individuais - Classes Tailwind inline

## 📱 Responsividade

O site é totalmente responsivo com breakpoints:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🌐 Deploy

### Vercel (Recomendado)

1. Faça push para GitHub
2. Conecte no [Vercel](https://vercel.com)
3. Deploy automático!

### Netlify

```bash
npm run build
# Deploy a pasta .next
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/NovaFeature`)
5. Abra um Pull Request

## 🏗️ Arquitetura

### Componentes Principais

- **Header**: Cabeçalho com logo e contador de progresso
- **Sidebar**: Navegação entre seções com barra de progresso
- **NavigationContent**: Conteúdo da navegação (reutilizável)
- **LessonCard**: Card de lição com conteúdo e exemplo de código
- **SectionHeader**: Cabeçalho de cada seção com ícone
- **Footer**: Rodapé da página

### Custom Hooks

- **useLessons**: Gerencia estado das lições completadas
  - `completedLessons`: Array de IDs das lições completadas
  - `toggleLesson`: Marca/desmarca lição como completa
- **useSection**: Controla a seção ativa
  - `activeSection`: Seção atual
  - `changeSection`: Altera seção e faz scroll
- **useSidebar**: Gerencia abertura/fechamento do sidebar mobile
  - `isSidebarOpen`: Estado do sidebar
  - `toggleSidebar`: Alterna estado
  - `closeSidebar`: Fecha sidebar

### Tipos TypeScript

Todos os tipos estão centralizados em `types/index.ts`:

- `Lesson`: Interface de uma lição
- `Section`: Interface de uma seção
- `SectionKey`: Union type com chaves das seções
- `Sections`: Record de seções
- Props de todos os componentes

## 📝 Melhorias Futuras

- [ ] Dark mode
- [ ] Sistema de usuários com autenticação
- [ ] Salvar progresso no localStorage ou banco de dados
- [ ] Quiz interativo ao final de cada seção
- [ ] Certificado de conclusão
- [ ] Mais seções (JavaScript, TypeScript, etc.)
- [ ] Editor de código interativo
- [ ] Exercícios práticos com validação
- [ ] Testes unitários com Jest/Testing Library
- [ ] Integração com CMS para gerenciar conteúdo

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com 💜 para ajudar iniciantes na programação.

---

**⭐ Se este projeto te ajudou, dê uma estrela no GitHub!**

## 📞 Suporte

Tem dúvidas? Abra uma [issue](https://github.com/seu-usuario/aprenda-programar/issues) no GitHub!

---

**Happy Coding! 🚀**
