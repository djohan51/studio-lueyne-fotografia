# Studio Lueyne Marcolan Fotografias

Landing page de página única para estúdio de fotografia em Joinville/SC.
HTML/CSS/JS puro, arquivo único, sem build e sem dependências (apenas a fonte via Google Fonts).

## Estrutura

```
.
├── index.html        # markup
├── css/
│   └── style.css     # tokens, layout, animações
├── js/
│   └── main.js       # scroll reveal, parallax, filtros, FAQ, form
├── img/              # coloque as fotos aqui
└── README.md
```

## Como publicar no GitHub Pages

1. Crie o repositório e envie os arquivos:

```bash
git init
git add .
git commit -m "Landing page Studio Lueyne Marcolan"
git branch -M main
git remote add origin git@github.com:USUARIO/REPO.git
git push -u origin main
```

2. No repositório: **Settings → Pages → Source: Deploy from a branch → `main` / `root`**.
3. A página fica em `https://USUARIO.github.io/REPO/`.

Para domínio próprio (`lueynemarcolan.com.br`), adicione um arquivo `CNAME` na raiz com o domínio e aponte o DNS para o GitHub Pages.

## O que trocar antes de publicar

| O quê | Onde |
|---|---|
| Fotos | `index.html` — cada `<div class="shot">` → `style="--src:url('img/01.jpg')"` |
| Foto do hero | `index.html` — `<div class="hero-bg shot">` |
| Número do WhatsApp | `js/main.js` — constante `WHATS` · e os `href="https://wa.me/5547900000000"` no `index.html` |
| E-mail | `contato@lueynemarcolan.com.br` na seção de contato |
| Instagram | `href="https://instagram.com"` (nav do rodapé e botão do portfólio) |
| Estatísticas | atributos `data-count` na seção "Sobre" |
| Valores dos pacotes | seção `#investimento` |
| Depoimentos | seção de citações (`.quote`) |

> Confirme com a Lueyne os números, prazos e valores — eles são placeholders plausíveis, não dados reais.

## Fotos: formato recomendado

- Largura de 1600–2000 px, qualidade ~80
- Converta para WebP (muito mais leve):

```bash
for f in img/*.jpg; do cwebp -q 80 "$f" -o "${f%.jpg}.webp"; done
```

- Hero: imagem horizontal, com área "respirável" na esquerda inferior (o título fica lá).
- Portfólio: respeite a proporção de cada tile (`t-tall` 3:4, `t-wide` 3:2, `t-sq` 1:1) para evitar cortes ruins.

## Acessibilidade e performance

- `prefers-reduced-motion` desliga todas as animações.
- Parallax e estado da nav rodam num único `requestAnimationFrame`.
- Paleta e tipografia ficam em variáveis CSS no topo do `css/style.css` — trocar a marca inteira é mexer em ~10 linhas.
- Foco visível em todos os elementos interativos; menu mobile com `aria-expanded`.
- Ao adicionar as fotos, inclua `role="img"` e `aria-label` nos tiles do portfólio, já que são `background-image`.

## SEO — próximos passos

- Trocar o `<meta name="description">` se mudar o posicionamento.
- Adicionar `og:image` e `og:title` no `<head>` para o preview em redes sociais.
- Adicionar JSON-LD de `LocalBusiness` com endereço, telefone e horário.
