# ModZone SAn — Mods Brasileiros para GTA San Andreas

Site estático (HTML5, CSS3 e JavaScript puro) para publicar mods brasileiros para GTA San Andreas. Não depende de bundler nem de etapa de build: é só subir a pasta para o GitHub Pages.

Design dark/graphite com um único acento âmbar, layout de loja de jogos e placeholders neutros para as imagens.

## Recursos

- Catálogo carregado dinamicamente a partir de `js/data.js`
- Busca em tempo real no header, com resultados e atalho `/` ou `Ctrl+K`
- Filtros por categoria e ordenação
- Card de destaque 16:9 no hero
- Modal com descrição, requisitos, instalação e download
- Layout responsivo, página 404 personalizada e botão de voltar ao topo
- Caminhos sempre relativos (`./css/...`, `./js/...`, `./img/...`)

## Estrutura de arquivos

```
index.html
404.html
README.md
.gitignore
css/style.css
js/data.js
js/script.js
img/favicon.svg
```

A pasta `img/` deve receber as imagens reais do projeto. As capas atuais são placeholders neutros (CSS), então o site funciona mesmo sem imagens. Os SVGs ilustrativos de uma versão anterior não são referenciados pelo layout e podem ser removidos da pasta.

## Como adicionar um mod

Abra `js/data.js` e adicione um objeto no array `mods`. Exemplo:

```js
{
  id: "meu-mod",
  nome: "Meu Mod",
  categoria: "mapas", // mapas | carros | skins | scripts | audio
  versao: "1.0.0",
  tamanho: "12,5 MB",
  compatibilidade: "PC / ModLoader",
  capa: "./img/meu-mod.webp",
  resumo: "Uma frase curta para o card.",
  descricao: "Descrição completa que aparece no modal.",
  requisitos: ["GTA SA v1.0 (PC)", "ModLoader 0.38+"],
  instalacao: ["Passo 1", "Passo 2", "Passo 3"],
  download: "./downloads/meu-mod.zip",
  destaque: false,
  novo: true
}
```

- `id` é único e deve ficar em minúsculas, sem espaços e sem acentos.
- `categoria` precisa combinar com o `id` de uma das `categorias`.
- `capa` pode ficar vazio (`""`) para usar o placeholder neutro. Para usar uma imagem real, indique o caminho relativo, por exemplo `./img/meu-mod.webp`.
- Para habilitar o download, coloque o `.zip` em `downloads/` (ou em outra pasta) e preencha a propriedade `download`. Observe o limite de ~100 MB por arquivo no GitHub Pages; packs maiores podem usar links externos.

## Imagem do card de destaque (hero)

O card de destaque usa o primeiro mod com `destaque: true`. Para exibir `./img/hero.webp` nessa área, preencha a propriedade `site.heroImage` em `js/data.js`:

```js
site: {
  nome: "ModZone SAn",
  /* ... */
  heroImage: "./img/hero.webp"
}
```

Enquanto `heroImage` estiver vazio, o container 16:9 mostra um placeholder neutro.

## Como adicionar imagens

Coloque os arquivos em `img/`, todos em minúsculas, sem espaços e sem acentos. Use caminhos relativos, por exemplo `./img/minha-capa.webp`. As imagens devem ter proporção 16:9 para o card de destaque e para as capas dos mods.

## Como publicar no GitHub Pages

1. Crie um repositório no GitHub e envie todos os arquivos para a branch `main`.
2. No repositório, vá em **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Em **Branch**, escolha `main` e a pasta `/(root)`.
5. Clique em **Save** e aguarde a publicação.
6. O site estará em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

> Como todos os caminhos são relativos, o site funciona tanto em um repositório de usuário quanto em um repositório de projeto.

## Personalização rápida

- **Cores:** variáveis no topo de `css/style.css` (`:root`). O acento é o âmbar `#f59e0b`.
- **Fontes:** link do Google Fonts em `index.html` e `404.html` (Space Grotesk + JetBrains Mono).
- **Links da comunidade:** campo `site` em `js/data.js`.
- **Mensagens de download:** em `js/script.js` (função `baixarMod`).

## Aviso legal

Projeto de fãs, sem afiliação com a Rockstar Games. GTA San Andreas é marca registrada da Rockstar Games. Os mods pertencem aos seus respectivos autores.
