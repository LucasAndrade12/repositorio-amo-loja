# Amô · Multimarcas femininas

Site institucional e vitrine da **Amô** (@aamoloja) — multimarca feminina de
Natal/RN com curadoria de moda atemporal e elegante para *mulheres que se
vestem com intenção*.

Inspirado na linguagem editorial de marcas de moda feminina como referência de
elegância atemporal, o projeto foi construído com foco no público de mulheres
30+, priorizando tipografia serifada refinada, paleta de neutros quentes
(marfim, creme, camel, terracota) e muito espaço em branco.

## Estrutura

```
index.html        Home — hero editorial, categorias, novidades, editorial, Instagram, newsletter
colecao.html      Coleção — grade de produtos com filtros por categoria
sobre.html        Sobre — história da marca, valores e consultoria de estilo
contato.html      Contato — informações da loja e formulário
assets/
  css/style.css   Design system completo (tokens, componentes, responsivo, dark-safe)
  js/main.js      Interações: menu, filtros, catálogo, reveal em scroll, formulários
  img/            Espaço para imagens locais
```

Como é um site 100% estático (HTML/CSS/JS puro, sem build), basta abrir o
`index.html` no navegador ou publicar o diretório em qualquer hospedagem
estática (GitHub Pages, Netlify, Vercel).

## Imagens

O visual base é **autossuficiente**: categorias, cards de produto e o feed do
Instagram usam arte em gradiente + textura (CSS/SVG), então o site sempre
renderiza bonito, mesmo offline.

As fotos editoriais (hero, história e still life) foram **geradas por IA** no
estilo da marca — paleta de neutros quentes, luz natural, estética analógica —
para servir de referência estética enquanto as fotos reais não entram. Elas
estão referenciadas por URL e aparecem sobre um fundo em gradiente que funciona
como fallback caso a imagem não carregue.

### Trocar pelas fotos reais do Instagram @aamoloja

1. Baixe as fotos desejadas do [@aamoloja](https://www.instagram.com/aamoloja/)
   e salve em `assets/img/` (ex.: `hero.jpg`, `editorial.jpg`).
2. **Hero / editoriais:** troque o `src`/`data-src` das `<img>` correspondentes
   nos arquivos `.html` pelo caminho local (ex.: `assets/img/hero.jpg`).
3. **Cards de produto:** em `assets/js/main.js`, adicione o campo `img` ao item
   do `CATALOG` — o card passa a exibir a foto automaticamente:
   ```js
   { name: 'Vestido Solar', brand: 'Cris Barros', price: 'R$ 689',
     cat: 'vestidos', img: 'assets/img/vestido-solar.jpg' }
   ```
4. **Feed do Instagram:** substitua os blocos de arte da grade `#instaGrid`
   (em `main.js`) por `<img>` com as fotos reais.

## Personalização rápida

- **Cores, fontes e espaçamentos:** variáveis em `:root` no topo de `style.css`.
- **Catálogo:** array `CATALOG` em `main.js`.
- **Marcas do carrossel:** seção `.brands` em `index.html`.
- **Contatos (WhatsApp, e-mail, endereço):** rodapé de cada página e `contato.html`.
  Os números de WhatsApp (`5584000000000`) são exemplos — substitua pelo real.

Feito com afeto para a Amô, em Natal/RN.
