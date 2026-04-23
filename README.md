# Artur de Pina — Portfolio

Portfolio profissional desenvolvido em Next.js 14, pronto para deploy na Vercel.

## 🚀 Como usar

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar localmente
```bash
npm run dev
```
Abrir [http://localhost:3000](http://localhost:3000)

### 3. Adicionar a tua foto
- Coloca a tua foto na pasta `/public/` com o nome `foto.jpg` (ou outro formato)
- Abre `components/Hero.js`
- Encontra o bloco com o comentário `↓↓↓ SUBSTITUA ESTE PLACEHOLDER PELA SUA FOTO ↓↓↓`
- Substitui o div placeholder por:
```jsx
<img 
  src="/foto.jpg" 
  alt="Artur de Pina"
  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
/>
```

## 📦 Deploy na Vercel

### Opção 1 — Vercel CLI
```bash
npm install -g vercel
vercel
```

### Opção 2 — GitHub + Vercel
1. Faz push do projeto para um repositório GitHub
2. Acede a [vercel.com](https://vercel.com)
3. Clica em "New Project" e importa o repositório
4. Vercel detecta Next.js automaticamente
5. Clica em "Deploy" 🎉

## 🎨 Personalização

- **Cores**: edita as variáveis CSS em `app/globals.css` (`:root { ... }`)
- **Experiências**: edita o array em `components/Experience.js`
- **Competências**: edita o array em `components/Skills.js`
- **Formação**: edita o array em `components/Education.js`
- **Contacto**: edita os links em `components/Contact.js`

## 🛠️ Stack
- Next.js 14 (App Router)
- Tailwind CSS
- Google Fonts (Playfair Display + DM Sans + DM Mono)
- CSS Animations (sem dependências externas)
