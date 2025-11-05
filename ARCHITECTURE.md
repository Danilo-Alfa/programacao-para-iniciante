# 🏗️ Documentação da Arquitetura

Este documento descreve a arquitetura e organização do projeto após a refatoração para TypeScript.

## 📋 Visão Geral

O projeto foi completamente refatorado de JavaScript para TypeScript, adotando uma arquitetura componentizada e modular que segue as melhores práticas do React e Next.js.

## 🗂️ Estrutura de Pastas

### `/app` - Páginas Next.js

```
app/
├── layout.tsx          # Layout raiz com metadata
├── page.tsx            # Página principal (Home)
└── globals.css         # Estilos globais + Tailwind
```

**Responsabilidades:**

- Define as rotas da aplicação (App Router)
- Configura metadata SEO
- Importa e orquestra os componentes

### `/components` - Componentes React

```
components/
├── layout/             # Componentes estruturais
│   ├── Header.tsx     # Cabeçalho fixo
│   ├── Sidebar.tsx    # Navegação lateral
│   ├── NavigationContent.tsx
│   └── index.ts       # Barrel export
├── lessons/           # Componentes de conteúdo
│   ├── LessonCard.tsx
│   ├── SectionHeader.tsx
│   └── index.ts
└── ui/                # Componentes reutilizáveis
    ├── Footer.tsx
    └── index.ts
```

**Responsabilidades:**

- Componentes isolados e reutilizáveis
- Cada componente tem uma única responsabilidade
- Props tipadas com TypeScript

### `/data` - Dados da Aplicação

```
data/
└── sections.ts         # Conteúdo das lições
```

**Responsabilidades:**

- Centraliza todo o conteúdo das lições
- Separa dados da lógica de apresentação
- Facilita manutenção e adição de novo conteúdo

### `/hooks` - Custom Hooks

```
hooks/
├── useLessons.ts      # Gerencia progresso
├── useSection.ts      # Controla navegação
├── useSidebar.ts      # Estado do menu mobile
└── index.ts           # Barrel export
```

**Responsabilidades:**

- Encapsula lógica de estado reutilizável
- Separa lógica de negócio da UI
- Facilita testes unitários

### `/types` - Definições TypeScript

```
types/
└── index.ts            # Todas as interfaces e tipos
```

**Responsabilidades:**

- Centraliza todas as definições de tipos
- Garante type-safety em todo o projeto
- Documenta a estrutura de dados

## 🔄 Fluxo de Dados

```
┌─────────────────────────────────────────────────────┐
│                    app/page.tsx                      │
│  (Página Principal - Orquestra tudo)                 │
│                                                       │
│  • Importa dados de data/sections.ts                 │
│  • Usa hooks para gerenciar estado                   │
│  • Renderiza componentes de layout e lessons         │
└─────────────────────────────────────────────────────┘
           │                    │
           ▼                    ▼
┌──────────────────┐  ┌──────────────────────┐
│  Custom Hooks     │  │  Componentes         │
│                   │  │                      │
│  • useLessons    │  │  • Header            │
│  • useSection    │  │  • Sidebar           │
│  • useSidebar    │  │  • LessonCard        │
└──────────────────┘  └──────────────────────┘
           │                    │
           └────────┬───────────┘
                    ▼
           ┌─────────────────┐
           │  types/index.ts │
           │                 │
           │  Garante        │
           │  Type-Safety    │
           └─────────────────┘
```

## 🎯 Padrões de Design Utilizados

### 1. **Component Composition**

Componentes pequenos e focados que se combinam para criar interfaces complexas.

```typescript
// Componente pai compõe componentes filhos
<div>
  <Header {...headerProps} />
  <Sidebar {...sidebarProps} />
  <main>
    <SectionHeader {...sectionProps} />
    <LessonCard {...lessonProps} />
  </main>
</div>
```

### 2. **Custom Hooks**

Lógica reutilizável extraída em hooks customizados.

```typescript
// Hook encapsula lógica de estado
const { completedLessons, toggleLesson } = useLessons();
```

### 3. **Barrel Exports**

Exports centralizados via index.ts para importações limpas.

```typescript
// Antes
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";

// Depois
import { Header, Sidebar } from "@/components/layout";
```

### 4. **Type-First Development**

Tipos definidos primeiro, garantindo contratos claros.

```typescript
// Tipo define o contrato
interface LessonCardProps {
  lesson: Lesson;
  index: number;
  isCompleted: boolean;
  onToggleComplete: (lessonId: string) => void;
}

// Componente implementa o contrato
export const LessonCard = ({
  lesson,
  index,
  isCompleted,
  onToggleComplete,
}: LessonCardProps) => {
  // ...
};
```

## 📦 Componentes Principais

### Header

**Localização:** `components/layout/Header.tsx`

**Props:**

- `completedCount: number` - Total de lições completadas
- `isSidebarOpen: boolean` - Estado do sidebar mobile
- `onToggleSidebar: () => void` - Callback para abrir/fechar

**Responsabilidades:**

- Exibe logo e título
- Mostra contador de progresso (desktop)
- Botão de menu mobile

### Sidebar

**Localização:** `components/layout/Sidebar.tsx`

**Props:**

- `sections: Sections` - Todas as seções
- `activeSection: SectionKey` - Seção atual
- `completedLessons: string[]` - IDs das lições completas
- `isOpen: boolean` - Estado do sidebar
- `onClose: () => void` - Callback para fechar
- `changeSection: (key: SectionKey) => void` - Navegar

**Responsabilidades:**

- Renderiza navegação entre seções
- Mostra progresso por seção
- Responsivo (mobile overlay / desktop fixo)

### LessonCard

**Localização:** `components/lessons/LessonCard.tsx`

**Props:**

- `lesson: Lesson` - Dados da lição
- `index: number` - Número da lição
- `isCompleted: boolean` - Estado de conclusão
- `onToggleComplete: (id: string) => void` - Marcar completo

**Responsabilidades:**

- Exibe conteúdo da lição
- Mostra exemplo de código (se houver)
- Botão para marcar como completo
- Indicador visual de progresso

## 🪝 Custom Hooks

### useLessons

**Localização:** `hooks/useLessons.ts`

**Retorna:**

```typescript
{
  completedLessons: string[]
  toggleLesson: (lessonId: string) => void
}
```

**Responsabilidade:**
Gerencia o estado das lições completadas usando useState.

### useSection

**Localização:** `hooks/useSection.ts`

**Retorna:**

```typescript
{
  activeSection: SectionKey
  changeSection: (sectionKey: SectionKey) => void
}
```

**Responsabilidade:**
Controla qual seção está ativa e faz scroll suave ao trocar.

### useSidebar

**Localização:** `hooks/useSidebar.ts`

**Retorna:**

```typescript
{
  isSidebarOpen: boolean
  toggleSidebar: () => void
  closeSidebar: () => void
}
```

**Responsabilidade:**
Gerencia o estado de abertura/fechamento do sidebar mobile.

## 🎨 Sistema de Tipos

### Tipos Principais

```typescript
// Lição individual
interface Lesson {
  id: string;
  title: string;
  content: string;
  example: string | null;
}

// Seção com múltiplas lições
interface Section {
  title: string;
  icon: LucideIcon;
  color: string;
  lessons: Lesson[];
}

// Chaves válidas das seções
type SectionKey = "intro" | "html" | "css" | "practice";

// Record de todas as seções
type Sections = Record<SectionKey, Section>;
```

## 🔧 Path Aliases

Configurados em `tsconfig.json` para importações limpas:

```typescript
"@/*": ["./*"]
"@/components/*": ["./components/*"]
"@/types/*": ["./types/*"]
"@/data/*": ["./data/*"]
"@/hooks/*": ["./hooks/*"]
```

**Uso:**

```typescript
// Antes
import { Header } from "../../components/layout/Header";

// Depois
import { Header } from "@/components/layout";
```

## 🚀 Melhorias Implementadas

### Antes da Refatoração

- ❌ JavaScript sem tipagem
- ❌ Código monolítico (900+ linhas em um arquivo)
- ❌ Dados misturados com lógica
- ❌ Difícil manutenção
- ❌ Sem reutilização de lógica

### Depois da Refatoração

- ✅ TypeScript com type-safety completo
- ✅ Componentes isolados e testáveis
- ✅ Dados separados em arquivos dedicados
- ✅ Hooks customizados reutilizáveis
- ✅ Fácil adição de novos recursos
- ✅ Path aliases para imports limpos
- ✅ Barrel exports para organização
- ✅ Documentação clara

## 📈 Próximas Melhorias Sugeridas

1. **Persistência de Dados**
   - Adicionar localStorage para salvar progresso
   - Criar hook `useLocalStorage`

2. **Testes**
   - Jest + Testing Library
   - Testes unitários para hooks
   - Testes de integração para componentes

3. **Storybook**
   - Documentar componentes visualmente
   - Facilitar desenvolvimento isolado

4. **Context API**
   - Remover prop drilling
   - Context para progresso do usuário

5. **Animações**
   - Framer Motion para transições
   - Animações ao trocar de seção

6. **SEO**
   - Metadata dinâmica por seção
   - Open Graph tags

## 🔍 Como Adicionar Novos Recursos

### 1. Adicionar Nova Seção

**Arquivo:** `types/index.ts`

```typescript
type SectionKey = "intro" | "html" | "css" | "practice" | "javascript";
```

**Arquivo:** `data/sections.ts`

```typescript
javascript: {
  title: 'JavaScript - A Interatividade',
  icon: Zap,
  color: 'from-yellow-600 to-yellow-700',
  lessons: [...]
}
```

### 2. Adicionar Novo Componente

**Criar arquivo:** `components/ui/Button.tsx`

```typescript
interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

export const Button = ({
  children,
  onClick,
  variant = "primary",
}: ButtonProps) => {
  // ...
};
```

**Exportar:** `components/ui/index.ts`

```typescript
export { Button } from "./Button";
```

**Usar:**

```typescript
import { Button } from "@/components/ui";
```

### 3. Adicionar Novo Hook

**Criar arquivo:** `hooks/useLocalStorage.ts`

```typescript
export const useLocalStorage = <T>(key: string, initialValue: T) => {
  // ...
};
```

**Exportar:** `hooks/index.ts`

```typescript
export { useLocalStorage } from "./useLocalStorage";
```

## 📚 Recursos e Referências

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**Mantido por:** Equipe de Desenvolvimento
**Última atualização:** 2025-11-05
