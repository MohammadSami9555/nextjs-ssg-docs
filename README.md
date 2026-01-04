# 📚 Next.js SSG Documentation Site

A modern, blazing-fast **Static Documentation Website** built using:

- ⚡ Next.js 14 (App Router)
- 🧭 Static Site Generation (SSG)
- 📝 Markdown based content
- 🌓 Light / Dark theme support
- 🔍 Search & Table of Contents
- ✅ React 19 hydration-safe components

Live demo: _(add after deploy)_

---

## ✨ Features

### 🚀 Static Site Generation (SSG)
All documentation pages are generated **statically at build time** for:

- 🔥 lightning fast performance
- 📈 SEO-friendly pages
- 🌎 free deployment anywhere (Vercel, Netlify, GitHub Pages)

---

### 📝 Write Docs in Markdown

Just add markdown files inside `/content`

content/
├── getting-started.md
├── installation.md
└── api-reference.md


Each file automatically becomes a page ⚡

---

### 🗂️ Dynamic Table of Contents (TOC)

- Automatically detects `h2` and `h3`
- Highlights current section while scrolling
- Works in both themes

---

### 🌙 Dark Mode

- Toggle button in sidebar
- Saves theme in `localStorage`
- Respects system preference

---

### 🔍 Instant Search

- Type to filter docs
- No backend required
- Fully client-side

---

### 📋 Copy Code Button

Every code block has **Copy button** for easy copying.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|--------|
Next.js 14 | Framework  
React 19 | UI  
Tailwind CSS | Styling  
TypeScript | Type safety  
Gray-Matter | Front-matter parsing  
Remark | Markdown → HTML  
sanitize-html | XSS protection  

---

## 🚀 Getting Started

### 1️⃣ Install dependencies

npm install


### 2️⃣ Run development server

npm run dev


Open:

http://localhost:3000


---

## 📦 Build for Production

npm run build
npm start


---

## 🧩 Project Structure

app/
├── layout.tsx
├── docs/
│ └── [slug]/page.tsx
components/
├── Sidebar.tsx
├── TOC.tsx
├── Search.tsx
└── CopyButton.tsx
content/
├── getting-started.md
├── installation.md
└── api-reference.md


---

## 🔐 Security

✔ HTML Sanitization enabled  
✔ XSS safe content rendering  
✔ React 19 safe updates  

---






