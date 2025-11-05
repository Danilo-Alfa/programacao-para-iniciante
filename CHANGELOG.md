# Changelog

## [2.2.0] - 2025-11-05

### 💾 Persistência de Progresso

#### ✨ Adicionado

- **localStorage para Progresso**: Progresso do usuário agora é salvo automaticamente
  - Lições completadas persistem entre sessões
  - Funciona mesmo após fechar o navegador
  - Sincronização automática entre múltiplas abas
  - SSR-safe (compatível com Next.js)

- **Hook useLocalStorage** (`hooks/useLocalStorage.ts`):
  - Hook reutilizável e type-safe para localStorage
  - Tratamento de erros robusto
  - Sincronização entre abas via StorageEvent
  - Verificação de SSR (typeof window)

- **Função clearProgress**: Capacidade de resetar todo o progresso
  - Útil para recomeçar do zero
  - Disponível via DevTools

- **Documentação**: `docs/LOCAL_STORAGE_PROGRESS.md`
  - Explicação técnica completa
  - Guia de uso e troubleshooting
  - Exemplos de teste
  - Considerações de segurança e privacidade

#### 📝 Modificado

- `hooks/useLessons.ts`: Agora usa `useLocalStorage` para persistência
- `hooks/index.ts`: Exporta novo hook `useLocalStorage`

#### 🎯 Benefícios

- Usuários não perdem progresso ao fechar o navegador
- Experiência mais profissional e confiável
- Motivação aumentada (ver progresso acumulado)
- Continuidade entre sessões de estudo

#### 🔐 Privacidade

- Dados armazenados apenas localmente
- Nenhuma informação pessoal coletada
- Não envia dados para servidor
- Compatível com LGPD/GDPR

#### 📊 Impacto

- Bundle size: +0.2 KB (useLocalStorage hook)
- Performance: Instantâneo (operações síncronas)
- UX: ⬆️⬆️⬆️ Melhoria significativa

---

## [2.1.1] - 2025-11-05

### 🐛 Correção de Bugs

#### 🔧 Corrigido

- **Gradientes dos Headers de Seção**: Corrigido bug onde os headers das seções apareciam brancos/bugados
  - Implementado mapeamento estático de gradientes
  - Garantia que Tailwind CSS inclui todas as classes no build
  - Todas as seções agora mostram seus gradientes corretamente:
    - 🔵 Introdução: Azul
    - 🟣 HTML: Índigo
    - 🟣 CSS: Roxo
    - 🟢 Próximos Passos: Esmeralda

- **Documentação**: Adicionado `docs/TAILWIND_GRADIENTS.md`
  - Explicação técnica do problema
  - Solução implementada
  - Guia para adicionar novos gradientes
  - Troubleshooting

#### 📝 Modificado

- `components/lessons/SectionHeader.tsx`: Adicionado `gradientMap` para classes estáticas

---

## [2.1.0] - 2025-11-05

### 👁️ Visualização de Código em Tempo Real

#### ✨ Adicionado

- **Botão "Ver Resultado"**: Adicionado em todos os exemplos de código HTML
  - Renderiza o código instantaneamente em um modal
  - Preview em iframe sandbox (seguro)
  - Interface de navegador simulada

- **Componente Modal** (`components/ui/Modal.tsx`):
  - Modal reutilizável e acessível
  - Fecha com ESC ou clicando fora
  - Animações suaves (fade-in, slide-up)
  - Bloqueia scroll do body quando aberto
  - Totalmente responsivo

- **Componente CodePreview** (`components/lessons/CodePreview.tsx`):
  - Detecta automaticamente código HTML
  - Prepara HTML com estrutura completa
  - Mostra código e resultado lado a lado
  - Dica educativa para o usuário
  - Botão verde "Ver Resultado" com ícone

- **Documentação**: `docs/CODE_PREVIEW.md`
  - Guia completo sobre a funcionalidade
  - Exemplos de uso
  - Detalhes de segurança e acessibilidade

#### 🎯 Benefícios

- Feedback visual imediato do código
- Melhor compreensão para iniciantes
- Experiência mais interativa
- 15+ lições HTML beneficiadas

#### 📊 Impacto

- Bundle size: 10.6 KB (aumento de 1 KB)
- Performance: Lazy load do modal
- Acessibilidade: Totalmente acessível

---

## [2.0.0] - 2025-11-05

### 🎉 Refatoração Completa para TypeScript

#### ✨ Adicionado

- **TypeScript**: Projeto completamente migrado para TypeScript
  - Configuração completa em `tsconfig.json`
  - 18 arquivos TypeScript criados
  - Type-safety em todo o código

- **Nova Estrutura de Pastas**:

  ```
  ├── components/     # Componentes organizados por categoria
  │   ├── layout/    # Header, Sidebar, NavigationContent
  │   ├── lessons/   # LessonCard, SectionHeader
  │   └── ui/        # Footer e componentes reutilizáveis
  ├── data/          # Dados centralizados (sections.ts)
  ├── hooks/         # Custom hooks reutilizáveis
  └── types/         # Definições TypeScript
  ```

- **Componentes Criados** (7 novos):
  - `Header.tsx` - Cabeçalho com contador de progresso
  - `Sidebar.tsx` - Navegação lateral responsiva
  - `NavigationContent.tsx` - Conteúdo da navegação
  - `LessonCard.tsx` - Card individual de lição
  - `SectionHeader.tsx` - Cabeçalho de seção
  - `Footer.tsx` - Rodapé da aplicação

- **Custom Hooks** (3 novos):
  - `useLessons` - Gerencia progresso das lições
  - `useSection` - Controla seção ativa
  - `useSidebar` - Gerencia estado do menu mobile

- **Sistema de Tipos**:
  - `Lesson` - Interface de lição
  - `Section` - Interface de seção
  - `SectionKey` - Union type das seções
  - `Sections` - Record de todas as seções
  - Props tipadas para todos os componentes

- **Path Aliases**:
  - `@/components/*` - Acesso aos componentes
  - `@/types/*` - Acesso aos tipos
  - `@/data/*` - Acesso aos dados
  - `@/hooks/*` - Acesso aos hooks

- **Barrel Exports**:
  - `index.ts` em cada pasta para imports limpos
  - Exemplo: `import { Header, Sidebar } from '@/components/layout'`

- **Documentação**:
  - `README.md` - Atualizado com nova estrutura
  - `ARCHITECTURE.md` - Documentação completa da arquitetura
  - `CHANGELOG.md` - Este arquivo

#### 🔄 Modificado

- **app/page.tsx** (anteriormente page.js):
  - Refatorado de 997 linhas para ~60 linhas
  - Utiliza componentes e hooks
  - Código limpo e organizado

- **app/layout.tsx** (anteriormente layout.js):
  - Convertido para TypeScript
  - Props tipadas corretamente
  - Metadata tipada com `Metadata` do Next.js

#### 🗑️ Removido

- Arquivos JavaScript antigos:
  - `app/page.js` → `app/page.tsx`
  - `app/layout.js` → `app/layout.tsx`

#### 🎯 Melhorias de Arquitetura

1. **Separação de Responsabilidades**
   - Dados separados da lógica (pasta `data/`)
   - Lógica separada da apresentação (pasta `hooks/`)
   - Componentes focados e reutilizáveis

2. **Manutenibilidade**
   - Código modular e testável
   - Fácil adicionar novas features
   - Componentes isolados

3. **Type Safety**
   - Erros detectados em tempo de desenvolvimento
   - IntelliSense melhorado
   - Refatoração mais segura

4. **Organização**
   - Estrutura de pastas clara
   - Imports limpos com aliases
   - Barrel exports para conveniência

5. **Escalabilidade**
   - Fácil adicionar novos componentes
   - Hooks reutilizáveis
   - Padrões consistentes

#### 📊 Estatísticas

- **Antes**: 1 arquivo monolítico (997 linhas)
- **Depois**: 18 arquivos TypeScript bem organizados
- **Componentes**: 7 componentes reutilizáveis
- **Hooks**: 3 custom hooks
- **Tipos**: 10+ interfaces e tipos
- **Build**: ✅ Compila sem erros
- **Size**: 9.64 kB (otimizado)

#### 🚀 Próximos Passos Sugeridos

- [ ] Adicionar testes unitários (Jest + Testing Library)
- [ ] Implementar persistência com localStorage
- [ ] Adicionar dark mode
- [ ] Criar mais seções (JavaScript, React, etc.)
- [ ] Implementar sistema de busca
- [ ] Adicionar quiz ao final de cada seção

---

## [1.0.0] - Data Anterior

### Versão Inicial

- Projeto em JavaScript
- Estrutura monolítica
- 20+ lições de HTML e CSS
- Design responsivo com Tailwind CSS
- Sistema básico de progresso
