Crie um aplicativo web completo em React + Vite chamado Compra Inteligente, totalmente em português do Brasil.

O objetivo é ajudar o usuário a economizar comparando preços de supermercados da cidade de Caçapava, com assinatura mensal simulada.

🏪 Supermercados incluídos:

Mini Preço

Economais

Carrefour

Simpatia

Shibata

Cada mercado deve ter:

Nome

Logo (imagem ou ícone)

Endereço completo

Link para abrir no Google Maps

🎯 FUNCIONALIDADES PRINCIPAIS

Colar Lista de Compras

Campo de texto grande onde o usuário pode colar itens (um por linha).

Exemplo:

2 arroz 5kg marca tio joão
1 leite integral italac
3 óleo soja lisa


Simular Compra

Compara os preços de todos os produtos entre os supermercados.

Mostra:

O total da lista em cada mercado.

A opção de melhor mix (itens mais baratos em mercados diferentes).

A economia total ao mesclar mercados.

Escolher Marca e Ver Imagem

O usuário pode clicar em um produto e escolher entre marcas disponíveis.

Cada marca tem nome, imagem e preço diferente por supermercado.

Histórico de Listas

Salvar automaticamente as últimas 5 listas de compras simuladas com:

Data da simulação

Valor total

Link “Ver detalhes”

Usar LocalStorage para guardar os históricos no navegador.

Atualização Automática de Preços

Simular atualização dos preços dos supermercados com pequenas variações automáticas a cada 24 horas (usando setInterval e math random).

Mesclar Supermercados

Exibir uma aba “💡 Melhor Mix de Preços” mostrando o valor final se o usuário comprar cada item no mercado mais barato.

Mostrar também quais mercados foram escolhidos por item.

Ver preços em um único mercado

Botão para simular apenas um supermercado específico (ex: “Ver só no Carrefour”).

Endereços clicáveis

Cada supermercado deve exibir o botão “📍 Ver no Google Maps” com link real do endereço.

Assinatura simulada

Mostrar resultados apenas após clicar em “Assinar por R$9,90/mês”.

Depois de “assinar”, destravar os cálculos (sem integração real).

🧱 ESTRUTURA DO PROJETO
src/
  App.jsx
  main.jsx
  index.css
  data/
    products.js
    markets.js
  utils/
    calc.js
  components/
    PasteList.jsx
    Results.jsx
    Subscribe.jsx
    History.jsx
    ProductSelector.jsx

🧮 FUNCIONALIDADE DE CÁLCULO (calc.js)

Converter preços para centavos antes de somar.

Calcular:

Total por mercado

Melhor mix (menor preço por item)

Economia total

🎨 DESIGN (index.css)

Layout moderno, intuitivo e responsivo (mobile e desktop).

Azul principal: #0b74de

Botões grandes, ícones simples (pode usar emoji).

Resultados organizados em cards com sombra leve.

💾 ARQUIVO data/products.js

Exemplo:

export const products = [
  {
    name: "Arroz 5kg",
    brands: [
      {
        name: "Tio João",
        image: "https://example.com/tiojoao.jpg",
        prices: { "Mini Preço": 24.90, Economais: 25.20, Carrefour: 26.00, Simpatia: 24.80, Shibata: 25.00 }
      },
      {
        name: "Camil",
        image: "https://example.com/camil.jpg",
        prices: { "Mini Preço": 25.10, Economais: 25.00, Carrefour: 25.80, Simpatia: 24.90, Shibata: 25.30 }
      }
    ]
  },
  ...
];

💾 ARQUIVO data/markets.js
export const markets = [
  { name: "Mini Preço", logo: "https://example.com/minipreco.png", address: "R. Centro, 123 - Caçapava", maps: "https://maps.google.com/?q=R.+Centro,+123+Caçapava" },
  { name: "Economais", logo: "https://example.com/economais.png", address: "Av. Brasil, 200", maps: "https://maps.google.com/?q=Av.+Brasil,+200+Caçapava" },
  ...
];

🧠 ARQUIVOS DE COMPONENTES

PasteList.jsx → Campo para colar a lista e botão de simular

Results.jsx → Mostra totais, melhor mix e economia

History.jsx → Exibe últimas 5 simulações (data e valor total)

Subscribe.jsx → Tela de bloqueio com botão “Assinar R$9,90/mês”

ProductSelector.jsx → Popup para escolher marca e ver imagem

⚙️ RODAR LOCALMENTE
npm create vite@latest compra-inteligente --template react
cd compra-inteligente
npm install
npm run dev

🚀 DEPLOY

No GitHub:

Faça commit e push do projeto.

Vá em https://vercel.com
.

Clique em “Add New → Import Project from GitHub → Deploy”.

No Replit:

Crie um novo Repl com template “React + Vite”.

Cole todos os arquivos.

Clique em “Deploy → Create static site”.

🎯 OBJETIVO FINAL

Um app web responsivo e completo, onde o usuário:

Cola a lista de compras,

Escolhe marcas com imagem,

Vê os preços e endereços dos mercados,

Compara os valores por mercado,

Gera economia ao mesclar,

Guarda histórico das 5 últimas compras,

E tudo isso com atualização automática dos preços.
