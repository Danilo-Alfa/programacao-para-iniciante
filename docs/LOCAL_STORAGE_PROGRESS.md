# 💾 Persistência de Progresso com localStorage

## 📋 Descrição

Implementamos a persistência automática do progresso do usuário usando **localStorage**. Agora, quando o usuário marca lições como concluídas, esse progresso é **automaticamente salvo** no navegador e **permanece mesmo após fechar e reabrir a página**.

## 🎯 Funcionalidades

### ✅ O que foi implementado:

1. **Salvamento Automático**: Progresso salvo instantaneamente ao completar lições
2. **Carregamento Automático**: Progresso restaurado ao abrir a página
3. **Sincronização entre Abas**: Mudanças sincronizadas entre múltiplas abas/janelas
4. **Função de Reset**: Capacidade de limpar todo o progresso
5. **SSR-Safe**: Funciona corretamente com Server-Side Rendering do Next.js

## 🔧 Implementação Técnica

### Hook useLocalStorage

Criamos um hook reutilizável e type-safe para trabalhar com localStorage:

**Arquivo:** `hooks/useLocalStorage.ts`

```typescript
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Inicializa com valor do localStorage ou valor inicial
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error loading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Salva no localStorage quando o valor muda
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);

      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error saving localStorage key "${key}":`, error);
    }
  };

  // Sincroniza com outras abas
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key && e.newValue) {
        setStoredValue(JSON.parse(e.newValue));
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [key]);

  return [storedValue, setValue] as const;
}
```

### Hook useLessons Atualizado

Modificamos o hook `useLessons` para usar localStorage:

**Arquivo:** `hooks/useLessons.ts`

```typescript
import { useLocalStorage } from "./useLocalStorage";

const STORAGE_KEY = "aprenda-programar:completed-lessons";

export const useLessons = () => {
  const [completedLessons, setCompletedLessons] = useLocalStorage<string[]>(
    STORAGE_KEY,
    [],
  );

  const toggleLesson = (lessonId: string) => {
    if (completedLessons.includes(lessonId)) {
      setCompletedLessons(completedLessons.filter((id) => id !== lessonId));
    } else {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  const clearProgress = () => {
    setCompletedLessons([]);
  };

  return {
    completedLessons,
    toggleLesson,
    clearProgress,
  };
};
```

## 💡 Como Funciona

### 1. Primeira Visita

```
Usuário acessa → localStorage vazio → [] lições completadas
```

### 2. Completando Lições

```
Marca "html-1" como completo
  ↓
useLessons atualiza estado
  ↓
useLocalStorage salva no localStorage
  ↓
localStorage['aprenda-programar:completed-lessons'] = ["html-1"]
```

### 3. Visita Subsequente

```
Usuário acessa novamente
  ↓
useLocalStorage busca do localStorage
  ↓
Encontra ["html-1", "html-2", "css-1"]
  ↓
Estado inicializado com progresso salvo
  ↓
Lições aparecem marcadas como completas ✅
```

### 4. Sincronização entre Abas

```
Aba 1: Marca "html-3" como completo
  ↓
localStorage atualizado
  ↓
Event 'storage' disparado
  ↓
Aba 2: Detecta mudança e atualiza UI
  ↓
Ambas as abas mostram progresso sincronizado
```

## 🔐 Segurança e Privacidade

### Dados Armazenados

```json
{
  "aprenda-programar:completed-lessons": ["web-1", "html-1", "html-2", "css-1"]
}
```

**Informações armazenadas:**

- ✅ IDs das lições completadas
- ❌ Nenhuma informação pessoal
- ❌ Nenhum dado sensível

### Limites do localStorage

- **Tamanho máximo**: ~5-10MB (varia por navegador)
- **Nosso uso**: ~1KB (array de strings)
- **Proporção**: 0.01% do limite 😊

### Privacidade

- ✅ Dados armazenados apenas localmente no navegador
- ✅ Nunca enviados para servidor
- ✅ Não rastreia usuários
- ✅ Não coleta dados pessoais
- ✅ Respeitoso com LGPD/GDPR

## 🎮 Como Usar

### Para Usuários

**Nada muda!** Tudo funciona automaticamente:

1. Complete lições normalmente
2. Feche o navegador
3. Reabra e veja seu progresso salvo! ✨

### Para Desenvolvedores

**Limpar progresso (DevTools):**

```javascript
// No Console do navegador
localStorage.removeItem("aprenda-programar:completed-lessons");
location.reload();
```

**Ver progresso salvo:**

```javascript
// No Console do navegador
JSON.parse(localStorage.getItem("aprenda-programar:completed-lessons"));
```

**Adicionar progresso manualmente (teste):**

```javascript
// No Console do navegador
localStorage.setItem(
  "aprenda-programar:completed-lessons",
  JSON.stringify(["web-1", "html-1", "html-2", "css-1"]),
);
location.reload();
```

## 🧪 Testando a Funcionalidade

### Teste 1: Salvamento Básico

1. Acesse o site
2. Marque 3 lições como completas
3. Recarregue a página (F5)
4. ✅ Lições devem continuar marcadas

### Teste 2: Navegador Fechado

1. Marque algumas lições
2. Feche o navegador completamente
3. Reabra e acesse o site
4. ✅ Progresso mantido

### Teste 3: Sincronização entre Abas

1. Abra o site em duas abas
2. Na Aba 1: Marque uma lição
3. Vá para Aba 2
4. ✅ Lição deve aparecer marcada na Aba 2

### Teste 4: DevTools

```javascript
// Console do navegador
console.log(localStorage.getItem("aprenda-programar:completed-lessons"));
// Deve mostrar: ["web-1", "html-1", ...]
```

## 🐛 Troubleshooting

### Progresso não salva?

**Causa 1: Modo anônimo/privado**

- localStorage desabilitado em modo privado
- Solução: Use modo normal

**Causa 2: Bloqueio de cookies/storage**

- Configurações do navegador bloqueando
- Solução: Permita localStorage para o site

**Causa 3: localStorage cheio**

- Limite de 5-10MB atingido
- Solução: Limpe outros sites ou use outro navegador

### Como verificar se funciona?

```javascript
// DevTools Console
try {
  localStorage.setItem("test", "works");
  console.log("✅ localStorage funcionando!");
  localStorage.removeItem("test");
} catch (e) {
  console.error("❌ localStorage bloqueado:", e);
}
```

### Progresso perdido após atualização?

- localStorage é específico por domínio
- Se mudar de `localhost` para domínio de produção, o progresso não transfere
- Isso é comportamento esperado e correto

## 🚀 Melhorias Futuras

Possíveis expansões para esta funcionalidade:

### 1. Exportar/Importar Progresso

```typescript
const exportProgress = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  const blob = new Blob([data], { type: "application/json" });
  // Download do arquivo
};

const importProgress = (file: File) => {
  // Ler arquivo e carregar progresso
};
```

### 2. Backup na Nuvem

- Salvar progresso em banco de dados
- Requer autenticação de usuário
- Sincronização entre dispositivos

### 3. Métricas de Aprendizado

```typescript
interface ProgressData {
  completedLessons: string[];
  startDate: string;
  lastAccess: string;
  timeSpent: number;
  lessonCompletionDates: Record<string, string>;
}
```

### 4. Resetar por Seção

```typescript
const clearSection = (sectionKey: SectionKey) => {
  const filtered = completedLessons.filter((id) => !id.startsWith(sectionKey));
  setCompletedLessons(filtered);
};
```

## 📊 Impacto

### Métricas

- **Bundle size**: +0.2 KB (useLocalStorage hook)
- **Performance**: Instantâneo (leitura/escrita síncrona)
- **UX**: ⬆️⬆️⬆️ Melhoria significativa!

### Benefícios para Usuários

1. **Continuidade**: Não perde progresso
2. **Motivação**: Ver progresso acumulado
3. **Conveniência**: Não precisa lembrar o que já fez
4. **Confiança**: Plataforma lembra do usuário

### Antes vs Depois

**Antes:**

```
Usuário completa 10 lições → Fecha navegador → Volta ao site
❌ Progresso perdido
😞 Frustrante
```

**Depois:**

```
Usuário completa 10 lições → Fecha navegador → Volta ao site
✅ Progresso mantido
😊 Experiência fluida
```

## 🎓 Lições Técnicas

### 1. SSR-Safe Code

Sempre verifique `typeof window !== 'undefined'` antes de acessar APIs do navegador:

```typescript
// ✅ CORRETO
if (typeof window !== "undefined") {
  localStorage.setItem(key, value);
}

// ❌ ERRADO (quebra no SSR)
localStorage.setItem(key, value);
```

### 2. Error Handling

localStorage pode lançar exceções:

```typescript
try {
  localStorage.setItem(key, value);
} catch (error) {
  // QuotaExceededError, SecurityError, etc
  console.error("Storage error:", error);
}
```

### 3. Type Safety

Use generics para manter type-safety:

```typescript
function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T) => void];
```

### 4. JSON Serialization

localStorage só aceita strings:

```typescript
// Salvar
localStorage.setItem(key, JSON.stringify(value));

// Carregar
JSON.parse(localStorage.getItem(key));
```

## 📚 Referências

- [MDN - Window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN - StorageEvent](https://developer.mozilla.org/en-US/docs/Web/API/StorageEvent)
- [Next.js - Client Components](https://nextjs.org/docs/app/building-your-application/rendering/client-components)
- [React - Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)

## 🎉 Conclusão

A persistência de progresso transforma a experiência do usuário, tornando a plataforma mais profissional e agradável de usar. É uma feature pequena com grande impacto!

**Usuários agora podem:**

- ✅ Estudar em sessões múltiplas
- ✅ Ver progresso acumulado
- ✅ Retomar de onde pararam
- ✅ Não se preocupar em perder dados

---

**Arquivos criados/modificados:**

- `hooks/useLocalStorage.ts` (novo)
- `hooks/useLessons.ts` (modificado)
- `hooks/index.ts` (modificado)

**Versão:** 2.2.0
