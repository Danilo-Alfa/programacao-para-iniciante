import { Code, Layout, Palette, BookOpen } from "lucide-react";
import { Sections } from "@/types";

export const sections: Sections = {
  intro: {
    title: "Introdução à Programação Web",
    icon: BookOpen,
    color: "from-blue-600 to-blue-700",
    lessons: [
      {
        id: "web-1",
        title: "O que é um Site?",
        content: `Um site é como uma casa digital na internet. Assim como uma casa física tem paredes, janelas e portas, um site tem estrutura, estilo e funcionalidades.

Imagine que você está construindo uma casa:
• A estrutura (paredes, teto, portas) = HTML
• A pintura e decoração (cores, móveis, estilo) = CSS
• A eletricidade e encanamento (coisas que funcionam) = JavaScript

Quando você acessa um site, seu navegador (Chrome, Firefox, etc.) "constrói" essa casa digital na sua tela.`,
        example: null,
      },
      {
        id: "web-2",
        title: "Frontend vs Backend",
        content: `Frontend: É tudo que você VÊ e INTERAGE em um site
• O design, cores, botões
• Os textos, imagens, formulários
• Como as coisas se movem na tela
• Linguagens: HTML, CSS, JavaScript

Backend: É tudo que acontece NOS BASTIDORES
• Banco de dados (onde ficam salvos os usuários, posts, etc.)
• Processamento de informações
• Segurança e autenticação
• Linguagens: Python, Java, Node.js, etc.

Analogia de Restaurante:
Frontend = O salão, cardápio, garçons (o que você vê)
Backend = A cozinha (onde a comida é preparada)`,
        example: null,
      },
      {
        id: "web-3",
        title: "Como a Web Funciona?",
        content: `Quando você acessa um site, acontece uma conversa entre seu computador e outro computador (servidor):

1. Você digita: www.exemplo.com
2. Seu navegador pergunta: "Onde está esse site?"
3. O DNS responde: "Está neste endereço: 192.168.1.1"
4. Seu navegador pede: "Me envie o site!"
5. O servidor envia: arquivos HTML, CSS e JavaScript
6. Seu navegador monta tudo e mostra na tela

É como pedir delivery:
• Você liga (acessa o site)
• O restaurante prepara (servidor processa)
• Entregam na sua casa (navegador exibe)`,
        example: null,
      },
    ],
  },
  html: {
    title: "HTML - A Estrutura",
    icon: Code,
    color: "from-indigo-600 to-indigo-700",
    lessons: [
      {
        id: "html-1",
        title: "O que é HTML?",
        content: `HTML (HyperText Markup Language) é a linguagem que estrutura páginas web.

Pense no HTML como o esqueleto de um site:
• Define ONDE cada coisa fica
• Organiza o conteúdo
• Não cuida de cores ou estilos (isso é CSS)

HTML usa "tags" (etiquetas) para marcar diferentes partes:
• <h1> para títulos grandes
• <p> para parágrafos
• <img> para imagens
• <a> para links`,
        example: `<!DOCTYPE html>
<html>
  <head>
    <title>Meu Primeiro Site</title>
  </head>
  <body>
    <h1>Olá, Mundo!</h1>
    <p>Este é meu primeiro parágrafo.</p>
  </body>
</html>`,
      },
      {
        id: "html-2",
        title: "Estrutura Básica",
        content: `Todo documento HTML tem uma estrutura padrão:

<!DOCTYPE html> - Diz ao navegador: "Isso é HTML5"

<html> - Tag raiz, engloba tudo

<head> - Informações SOBRE a página
  • Título que aparece na aba
  • Metadados
  • Links para CSS

<body> - O CONTEÚDO visível da página
  • Tudo que o usuário vê fica aqui`,
        example: `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8">
    <title>Título da Aba</title>
  </head>
  <body>
    <!-- Seu conteúdo aqui -->
    <h1>Bem-vindo!</h1>
  </body>
</html>`,
      },
      {
        id: "html-3",
        title: "Tags Essenciais de Texto",
        content: `Tags para organizar e estruturar texto:

<h1> até <h6> - Títulos (h1 é o maior, h6 o menor)
<p> - Parágrafo normal
<strong> - Texto importante (negrito)
<em> - Texto enfatizado (itálico)
<br> - Quebra de linha
<hr> - Linha horizontal separadora

Lembre-se: A maioria das tags precisa ABRIR e FECHAR
• Abre: <p>
• Fecha: </p>`,
        example: `<h1>Título Principal</h1>
<h2>Subtítulo</h2>

<p>Este é um parágrafo normal com
<strong>texto importante</strong> e
<em>texto enfatizado</em>.</p>

<p>Primeira linha.<br>
Segunda linha na mesma tag p.</p>

<hr>

<p>Conteúdo após a linha.</p>`,
      },
      {
        id: "html-4",
        title: "Links e Imagens",
        content: `<a> - Link (ancora)
• href: para onde o link vai
• Exemplo: <a href="https://google.com">Ir ao Google</a>

<img> - Imagem
• src: caminho da imagem
• alt: texto alternativo (importante para acessibilidade)
• Não precisa tag de fechamento!
• Exemplo: <img src="foto.jpg" alt="Descrição">

Tipos de caminhos:
• Absoluto: https://site.com/imagem.jpg
• Relativo: imagens/foto.jpg`,
        example: `<!-- Link externo -->
<a href="https://google.com">
  Visitar Google
</a>

<!-- Link para outra página do site -->
<a href="contato.html">
  Entre em Contato
</a>

<!-- Imagem -->
<img
  src="logo.png"
  alt="Logo da empresa"
>

<!-- Link com imagem -->
<a href="home.html">
  <img src="botao.png" alt="Voltar">
</a>`,
      },
      {
        id: "html-5",
        title: "Listas",
        content: `Três tipos de listas:

<ul> - Lista NÃO ordenada (bolinhas)
<ol> - Lista ORDENADA (números)
<li> - Cada item da lista

<dl>, <dt>, <dd> - Lista de definições
• dt: termo
• dd: definição

Use listas para organizar itens relacionados!`,
        example: `<!-- Lista não ordenada -->
<ul>
  <li>Café</li>
  <li>Chá</li>
  <li>Suco</li>
</ul>

<!-- Lista ordenada -->
<ol>
  <li>Acordar</li>
  <li>Escovar os dentes</li>
  <li>Tomar café</li>
</ol>

<!-- Lista de definições -->
<dl>
  <dt>HTML</dt>
  <dd>Linguagem de marcação</dd>

  <dt>CSS</dt>
  <dd>Linguagem de estilo</dd>
</dl>`,
      },
      {
        id: "html-6",
        title: "Div e Span - Containers",
        content: `<div> - Container BLOCO
• Ocupa toda a largura disponível
• Usado para agrupar elementos maiores
• Cria uma nova linha

<span> - Container INLINE
• Ocupa apenas o espaço necessário
• Usado para estilizar parte de um texto
• Não cria nova linha

Pense assim:
• <div> = caixa grande
• <span> = marcador de texto`,
        example: `<!-- Div: agrupa seções -->
<div>
  <h2>Seção Sobre</h2>
  <p>Conteúdo da seção...</p>
</div>

<div>
  <h2>Seção Contato</h2>
  <p>Mais conteúdo...</p>
</div>

<!-- Span: estiliza parte do texto -->
<p>
  Este texto é normal, mas
  <span style="color: red;">
    esta parte é vermelha
  </span>
  e depois volta ao normal.
</p>`,
      },
      {
        id: "html-7",
        title: "Formulários Básicos",
        content: `<form> - Container do formulário
<input> - Campo de entrada
<label> - Rótulo do campo
<button> - Botão

Tipos de input importantes:
• type="text" - texto simples
• type="email" - email
• type="password" - senha
• type="submit" - enviar formulário

Labels melhoram acessibilidade!`,
        example: `<form>
  <label for="nome">Nome:</label>
  <input
    type="text"
    id="nome"
    name="nome"
  >

  <label for="email">Email:</label>
  <input
    type="email"
    id="email"
    name="email"
  >

  <label for="senha">Senha:</label>
  <input
    type="password"
    id="senha"
    name="senha"
  >

  <button type="submit">
    Enviar
  </button>
</form>`,
      },
    ],
  },
  css: {
    title: "CSS - O Estilo",
    icon: Palette,
    color: "from-purple-600 to-purple-700",
    lessons: [
      {
        id: "css-1",
        title: "O que é CSS?",
        content: `CSS (Cascading Style Sheets) é a linguagem que dá ESTILO às páginas web.

Se HTML é o esqueleto, CSS é:
• As roupas
• A maquiagem
• A decoração

CSS controla:
• Cores
• Tamanhos
• Espaçamentos
• Posicionamento
• Animações

Sintaxe: seletor { propriedade: valor; }`,
        example: `/* Deixa todos os parágrafos azuis */
p {
  color: blue;
  font-size: 16px;
}

/* Deixa títulos h1 vermelhos e grandes */
h1 {
  color: red;
  font-size: 32px;
  font-weight: bold;
}`,
      },
      {
        id: "css-2",
        title: "Três Formas de Adicionar CSS",
        content: `1. INLINE - Direto no elemento (NÃO recomendado)
   <p style="color: red;">Texto</p>

2. INTERNO - Na tag <style> dentro do <head>
   <style>
     p { color: red; }
   </style>

3. EXTERNO - Arquivo separado .css (MELHOR opção!)
   <link rel="stylesheet" href="estilo.css">

Por que externo é melhor?
• Organização: código separado
• Reutilização: um CSS para várias páginas
• Manutenção: mais fácil de atualizar
• Performance: navegador faz cache`,
        example: `<!-- arquivo: index.html -->
<!DOCTYPE html>
<html>
  <head>
    <!-- CSS Externo -->
    <link rel="stylesheet" href="estilo.css">
  </head>
  <body>
    <h1>Meu Site</h1>
    <p>Conteúdo aqui</p>
  </body>
</html>

/* arquivo: estilo.css */
h1 {
  color: navy;
  font-size: 36px;
}

p {
  color: gray;
  line-height: 1.6;
}`,
      },
      {
        id: "css-3",
        title: "Seletores Básicos",
        content: `Seletores dizem QUAL elemento estilizar:

1. ELEMENTO - Seleciona pela tag
   p { ... }

2. CLASSE - Seleciona pela classe (reutilizável)
   .destaque { ... }
   HTML: <p class="destaque">

3. ID - Seleciona pelo ID (único na página)
   #cabecalho { ... }
   HTML: <header id="cabecalho">

4. UNIVERSAL - Seleciona tudo
   * { ... }

Classes são as mais usadas no dia a dia!`,
        example: `/* Elemento: todos os parágrafos */
p {
  color: black;
}

/* Classe: elementos com class="destaque" */
.destaque {
  background-color: yellow;
  font-weight: bold;
}

/* ID: elemento com id="menu" */
#menu {
  background-color: navy;
}

/* Universal: zera margin de tudo */
* {
  margin: 0;
  padding: 0;
}`,
      },
      {
        id: "css-4",
        title: "Cores",
        content: `Formas de definir cores:

1. NOMES - 140 cores com nomes
   color: red;
   color: blue;

2. HEXADECIMAL - Código de 6 dígitos
   color: #FF0000; (vermelho)
   color: #0000FF; (azul)

3. RGB - Red, Green, Blue (0-255)
   color: rgb(255, 0, 0); (vermelho)

4. RGBA - RGB + transparência (0-1)
   color: rgba(255, 0, 0, 0.5); (vermelho 50% transparente)

Dica: Use ferramentas color picker online!`,
        example: `/* Cor de fundo */
body {
  background-color: #f5f5f5;
}

/* Cor do texto */
h1 {
  color: #2c3e50;
}

/* Cor com transparência */
.caixa {
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
}

/* Cores nomeadas */
.erro {
  color: red;
  background-color: pink;
}`,
      },
      {
        id: "css-5",
        title: "Box Model - O Modelo de Caixa",
        content: `Todo elemento HTML é uma CAIXA com 4 partes:

1. CONTENT - O conteúdo (texto, imagem)
2. PADDING - Espaço INTERNO (entre conteúdo e borda)
3. BORDER - A borda da caixa
4. MARGIN - Espaço EXTERNO (entre caixas)

Imagine uma caixa de presente:
• Content = o presente
• Padding = papel de seda dentro
• Border = a caixa em si
• Margin = espaço entre caixas na estante

width e height definem o tamanho do content`,
        example: `.caixa {
  /* Conteúdo */
  width: 200px;
  height: 100px;

  /* Espaço interno */
  padding: 20px;

  /* Borda */
  border: 2px solid black;

  /* Espaço externo */
  margin: 10px;

  background-color: lightblue;
}

/* Padding individual por lado */
.exemplo {
  padding-top: 10px;
  padding-right: 20px;
  padding-bottom: 10px;
  padding-left: 20px;

  /* Ou shorthand */
  padding: 10px 20px 10px 20px;
}`,
      },
      {
        id: "css-6",
        title: "Display e Posicionamento Básico",
        content: `DISPLAY - Como o elemento se comporta:

display: block;
• Ocupa toda a largura
• Cria nova linha
• Exemplos: div, h1, p

display: inline;
• Ocupa só o necessário
• Fica na mesma linha
• Exemplos: span, a, strong

display: inline-block;
• Inline mas aceita width/height

display: none;
• Esconde o elemento

Use block para seções, inline para texto!`,
        example: `/* Todos os divs são block por padrão */
div {
  display: block;
  width: 100%;
  margin-bottom: 20px;
}

/* Link como botão (inline → block) */
.botao {
  display: inline-block;
  padding: 10px 20px;
  background-color: blue;
  color: white;
  text-decoration: none;
}

/* Esconder elemento */
.oculto {
  display: none;
}

/* Elementos na mesma linha */
.menu-item {
  display: inline-block;
  margin-right: 15px;
}`,
      },
      {
        id: "css-7",
        title: "Flexbox - Layout Moderno",
        content: `Flexbox é a forma MODERNA de organizar elementos.

No container pai:
display: flex;

Propriedades principais:
• flex-direction: row (linha) ou column (coluna)
• justify-content: alinha no eixo principal
  - flex-start, center, flex-end, space-between
• align-items: alinha no eixo cruzado
  - flex-start, center, flex-end, stretch

Use para:
• Centralizar elementos
• Criar menus horizontais
• Layouts responsivos`,
        example: `/* Container flex */
.container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
}

/* Centralizar perfeitamente */
.centralizador {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

/* Menu horizontal */
.menu {
  display: flex;
  gap: 15px;
  list-style: none;
}

/* Cards lado a lado */
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}`,
      },
      {
        id: "css-8",
        title: "Responsividade - Media Queries",
        content: `Sites precisam funcionar em TODOS os tamanhos de tela!

Media Queries permitem estilos diferentes por tamanho:

@media (max-width: 768px) {
  /* CSS para telas pequenas */
}

Breakpoints comuns:
• Mobile: 0-768px
• Tablet: 768-1024px
• Desktop: 1024px+

Mobile-first: comece pequeno, expanda!`,
        example: `/* Estilos para todos */
.container {
  width: 1200px;
  margin: 0 auto;
}

.texto {
  font-size: 18px;
}

/* Tablets (até 1024px) */
@media (max-width: 1024px) {
  .container {
    width: 100%;
    padding: 0 20px;
  }
}

/* Celulares (até 768px) */
@media (max-width: 768px) {
  .texto {
    font-size: 16px;
  }

  .menu {
    flex-direction: column;
  }
}`,
      },
    ],
  },
  practice: {
    title: "Próximos Passos",
    icon: Layout,
    color: "from-emerald-600 to-emerald-700",
    lessons: [
      {
        id: "next-1",
        title: "Como Praticar",
        content: `Agora que você conhece o básico, PRATIQUE!

1. Crie seu primeiro site
   • Uma página sobre você
   • Use HTML para estrutura
   • Use CSS para estilo

2. Clone sites simples
   • Veja um site que gosta
   • Tente recriar a aparência
   • Compare seu código

3. Desafios diários
   • Um pequeno componente por dia
   • Botão estilizado
   • Card de produto
   • Menu de navegação

4. Ferramentas úteis
   • VS Code (editor)
   • Chrome DevTools (inspecionar sites)
   • CodePen (praticar online)

Lembre-se: programação se aprende FAZENDO!`,
        example: null,
      },
      {
        id: "next-2",
        title: "Recursos para Continuar",
        content: `Sites para praticar:
• freeCodeCamp - Cursos grátis completos
• MDN Web Docs - Documentação oficial
• W3Schools - Tutoriais práticos
• Frontend Mentor - Desafios reais

YouTube (canais BR):
• Rocketseat
• Filipe Deschamps
• Código Fonte TV
• Dev Soutinho

Comunidades:
• Discord da Rocketseat
• Reddit: r/webdev
• Stack Overflow (para dúvidas)

Próximo passo: JavaScript!
Depois de dominar HTML e CSS, aprenda JavaScript para tornar seus sites interativos.`,
        example: null,
      },
    ],
  },
};
