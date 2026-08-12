# Karen Silva — Landing Page (React)

Projeto React (Vite) da landing page, em **3 idiomas** (Português, Inglês, Espanhol),
organizado para você editar facilmente cores, textos e contato sem mexer no código
dos componentes.

## Como rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`. Para gerar a versão de produção (arquivos estáticos
prontos para hospedar em qualquer lugar — Vercel, Netlify, Hostinger, etc):

```bash
npm run build
```

Os arquivos finais saem na pasta `dist/`.

## Onde editar cada coisa

```
src/
├── data/
│   ├── siteConfig.js        ← WhatsApp, e-mail, Instagram, TikTok, ano do rodapé
│   ├── icons.js              ← ícones SVG usados no site
│   └── content/
│       ├── pt.js              ← TODO o texto em português
│       ├── en.js              ← TODO o texto em inglês
│       ├── es.js              ← TODO o texto em espanhol
│       └── index.js           ← registro dos idiomas disponíveis
│
├── styles/
│   ├── colors.css            ← TODAS as cores do site (variáveis CSS) — comece aqui
│   ├── global.css            ← reset, tipografia, botões
│   ├── nav.css                ← menu e seletor de idioma
│   ├── hero.css                ← seção inicial (banner)
│   ├── pricing.css            ← faixa de preço + seção "o que está incluso" + tabela de preços
│   ├── modelos.css            ← grade de modelos/templates
│   └── sections.css           ← "como funciona", FAQ, CTA final, WhatsApp flutuante, rodapé
│
├── components/                ← um arquivo por seção da página (Hero, Faq, Precos, etc)
├── context/LanguageContext.jsx ← lógica de troca de idioma (não precisa mexer)
└── App.jsx                    ← organiza a ordem das seções na página
```

### 1. Trocar as cores
Abra `src/styles/colors.css`. Cada variável (`--terracotta`, `--moss`, `--cream`, etc)
controla uma cor em todo o site. Troque o valor hexadecimal e pronto — não precisa
mexer em mais nada.

### 2. Trocar textos
Abra `src/data/content/pt.js` (ou `en.js` / `es.js`). É um objeto JavaScript comum,
organizado por seção (`hero`, `precos`, `faq`, etc). Edite os textos entre aspas.
**Importante:** os três arquivos têm exatamente a mesma estrutura — se adicionar um
campo em um, adicione o equivalente traduzido nos outros dois, ou o site quebra
nesse idioma.

### 3. Trocar WhatsApp / e-mail / Instagram
Tudo isso fica em um único lugar: `src/data/siteConfig.js`. Edite ali e o número/e-mail
atualiza em todos os botões, no rodapé e na barra lateral de redes sociais.

### 4. Adicionar um novo modelo/template na seção "Modelos"
Cada modelo é um objeto dentro do array `slides` em `pt.js` / `en.js` / `es.js`
(precisa existir a mesma entrada nos 3 arquivos, com o `key` idêntico). O componente
`src/components/MockBrowser.jsx` decide como desenhar a prévia com base no `key`.

### 5. Adicionar um novo idioma
1. Duplique `src/data/content/pt.js` como `src/data/content/xx.js` e traduza tudo.
2. Registre-o em `src/data/content/index.js` (adicione ao objeto `content` e ao
   array `languages`).
3. O seletor de idioma no menu já aparece automaticamente.

## Versões HTML standalone (sem build)

Se preferir hospedar sem processo de build (só subir o arquivo), use os três
arquivos `.html` autônomos enviados junto com este projeto:

- `landing-page-vendas-karen-pt.html`
- `landing-page-vendas-karen-en.html`
- `landing-page-vendas-karen-es.html`

Eles têm o mesmo visual e funcionam abrindo direto no navegador ou subindo em
qualquer hospedagem simples — mas para editar cores/textos ali é preciso mexer
direto no HTML (não têm a mesma separação organizada do projeto React).
