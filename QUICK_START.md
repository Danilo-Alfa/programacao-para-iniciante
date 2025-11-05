# 🚀 Guia Rápido de Uso

## 📦 Instalação Rápida

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev

# 3. Abrir no navegador
http://localhost:3000
```

## 🎯 Funcionalidades Principais

### 1. Navegação entre Seções

- Use o menu lateral para navegar entre as 4 seções
- Progresso mostrado em cada seção
- Mobile: Use o botão de menu (☰)

### 2. Sistema de Progresso

- Clique em "Marcar como lido" em cada lição
- Acompanhe seu progresso no header (desktop)
- Barra de progresso visual por seção

### 3. 👁️ **NOVO: Ver Resultado do Código**

- **Botão verde "Ver Resultado"** aparece em exemplos HTML
- Clique para ver o código renderizado
- Modal mostra:
  - ✅ Preview do código em tempo real
  - ✅ Simulação de navegador
  - ✅ Código HTML completo
  - ✅ Dica educativa

**Como usar:**

1. Leia a lição sobre HTML
2. Veja o exemplo de código
3. Clique em **"Ver Resultado"**
4. Veja como o navegador renderiza!
5. Feche com ESC ou clicando fora

## 📱 Responsivo

- **Mobile**: Menu hambúrguer, layout vertical
- **Tablet**: Layout adaptado
- **Desktop**: Sidebar fixo, layout amplo

## ⌨️ Atalhos de Teclado

- `ESC` - Fecha o modal de preview
- Scroll suave ao trocar de seção

## 🎨 Temas de Cor por Seção

- 🔵 **Introdução**: Azul
- 🟣 **HTML**: Índigo
- 🟣 **CSS**: Roxo
- 🟢 **Próximos Passos**: Verde

## 📚 Conteúdo Disponível

### 🌐 Introdução (3 lições)

Conceitos básicos de web

### 📝 HTML (7 lições)

Estrutura e tags essenciais

- ✅ Todas com preview de código!

### 🎨 CSS (8 lições)

Estilização e layout

- ✅ Exemplos com CSS inline visualizáveis

### 🚀 Próximos Passos (2 lições)

Como continuar aprendendo

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento (hot reload)
npm run dev

# Build de produção
npm run build

# Rodar produção
npm start

# Lint (verificar código)
npm run lint
```

## 🎓 Dicas de Uso

### Para Estudantes

1. **Leia com atenção**: Cada lição tem conteúdo didático
2. **Experimente o código**: Use o botão "Ver Resultado"
3. **Marque como concluído**: Acompanhe seu progresso
4. **Pratique**: Copie os exemplos e modifique no VS Code

### Para Professores

1. **Apresentação**: Use em aulas presenciais
2. **Dever de casa**: Peça para completar seções
3. **Projeto base**: Fork e customize o conteúdo
4. **Feedback**: Mostre os resultados usando o preview

## 🌟 Recursos Destacados

### Modal de Preview

- Interface de navegador simulada
- Preview seguro (sandbox)
- Código e resultado lado a lado
- Dica educativa inclusa

### Sistema de Progresso

- Persistente durante a sessão
- Visual intuitivo (check verde)
- Contador no header

### Design Moderno

- Gradientes suaves
- Animações fluidas
- Ícones Lucide React
- Tailwind CSS

## 🐛 Problemas Comuns

### Preview não aparece?

- Só funciona com código HTML (tags `<>`)
- Código CSS puro não tem preview

### Menu não abre no mobile?

- Verifique o ícone ☰ no canto superior direito
- Clique fora para fechar

### Progresso não salva?

- Progresso é mantido durante a sessão
- Atualizar a página reseta (localStorage futuro)

## 📖 Documentação Completa

- [README.md](README.md) - Visão geral completa
- [ARCHITECTURE.md](ARCHITECTURE.md) - Arquitetura do código
- [CODE_PREVIEW.md](docs/CODE_PREVIEW.md) - Detalhes do preview
- [CHANGELOG.md](CHANGELOG.md) - Histórico de mudanças

## 🤝 Contribuir

Quer adicionar conteúdo?

1. Edite `data/sections.ts`
2. Adicione nova lição no array `lessons`
3. Use o formato:

```typescript
{
  id: 'html-nova',
  title: 'Nova Lição',
  content: 'Conteúdo explicativo...',
  example: '<h1>Código HTML</h1>' // ou null
}
```

## 💡 Próximos Recursos

Planejados para futuras versões:

- [ ] localStorage para salvar progresso
- [ ] Dark mode
- [ ] Editor inline de código
- [ ] Mais seções (JavaScript, React)
- [ ] Quiz interativo
- [ ] Certificado de conclusão

## 🎉 Aproveite!

O projeto está pronto para usar. Explore, aprenda e divirta-se programando!

**Dúvidas?** Consulte a documentação completa ou abra uma issue.

---

**Happy Coding! 🚀**
