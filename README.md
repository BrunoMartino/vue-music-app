# Vue 3 Music App 🎵

**Um player de áudio simples** construído com Vue 3, Pinia, Howler.js e Tailwind CSS (Dark Mode).

---

## 📦 Tecnologias

- **Vue 3** (Composition API)
- **Pinia** (gerenciamento de estado)
- **Howler.js** (reprodução de áudio)
- **Tailwind CSS** (estilos utilitários, tema escuro)
- **Vite** (tooling de build)

---

## 🚀 Instalação

1. Clone este repositório:

   ```bash
   git clone https://github.com/SEU_USUARIO/vue3-music-app.git
   cd vue3-music-app
   ```

2. Instale as dependências:

   ```bash
   npm install
   # ou yarn
   yarn
   ```

---

## ⚙️ Configuração do Tailwind CSS

Este projeto já vem com Tailwind configurado. Caso queira recriar:

1. Instale:

   ```bash
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   ```

2. Em `tailwind.config.js`, defina o modo escuro e paths:

   ```js
   module.exports = {
     darkMode: "class",
     content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
     theme: { extend: {} },
     plugins: [],
   };
   ```

3. No `src/index.css`, importe as diretivas:

   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

4. Em `App.vue` ou `main.ts`, adicione a classe `dark` no `<body>` ou contêiner raiz para ativar o tema escuro.

---

## 🔊 Configuração do Howler.js

1. Instale Howler:

   ```bash
   npm install howler
   # ou yarn
   yarn add howler
   ```

2. (Opcional) Para tipagens TS:

   ```bash
   npm install -D @types/howler
   # ou yarn
   yarn add -D @types/howler
   ```

3. A store Pinia (`src/stores/musicStore.ts`) já está preparada para usar Howler:

   ```ts
   import { Howl } from "howler";
   // ...
   this.player = new Howl({
     src: [this.current.src],
     html5: true,
     onend: () => this.next(),
   });
   ```

---

## 💻 Scripts Disponíveis

- **`npm run dev`**
  Inicia o servidor de desenvolvimento ([http://localhost:3000](http://localhost:3000)).
- **`npm run build`**
  Gera os arquivos de produção (pasta `dist/`).
- **`npm run serve`**
  Serve a versão de produção localmente.

---

## 🛠 Estrutura do Projeto

```
src/
├── assets/         # Arquivos estáticos (MP3, imagens)
├── components/     # Componentes Vue (AudioPlayer.vue, About.vue, etc.)
├── stores/         # Pinia stores (musicStore.ts)
├── App.vue
├── main.ts         # Setup do Vue + Pinia + Tailwind
├── index.css       # Importação do Tailwind
└── router/         # (opcional) rotas do Vue Router
```

---

## 🙌 Uso

1. Adicione suas faixas em `src/assets/music/`.
2. Atualize o array `songs` na store para incluir novos itens.
3. Importe e renderize `<AudioPlayer />` ou `<About />` em suas views.

---

## 📜 Licença

MIT © Seu Nome
