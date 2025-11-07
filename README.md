<div align="center">

# 🛍️ **E-Shop – React + Redux E-Commerce Website**

### 🧡 Built with React, Redux Toolkit, Tailwind CSS & Vite

[![React](https://img.shields.io/badge/React-18.0.0-blue?logo=react)](https://reactjs.org/)
[![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-1.9.0-purple?logo=redux)](https://redux-toolkit.js.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.0-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.0-yellow?logo=vite)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

### ⚡ **A modern, responsive e-commerce platform built using the MERN frontend stack.**

</div>

---

## 🧭 Table of Contents
- [✨ Overview](#-overview)
- [🚀 Live Demo](#-live-demo)
- [🧩 Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📦 Installation & Setup](#-installation--setup)
- [📁 Folder Structure](#-folder-structure)
- [⚙️ Vite Configuration](#️-vite-configuration)
- [🧠 Concepts Demonstrated](#-concepts-demonstrated)


---

## ✨ Overview

**E-Shop** is a modern and fully responsive **e-commerce web application** built using **React.js**, **Redux Toolkit**, and **Tailwind CSS**, powered by **Vite** for lightning-fast development and optimized performance.  

It provides a seamless shopping flow — from browsing products to checkout — with clean UI, smooth navigation, and modular component design.

---

## 🧩 Features

- 🏠 **Home Page:** Hero section, product categories, and featured products  
- 🛒 **Shop Page:** View all products dynamically via Redux state  
- 🔍 **Search & Filter:** Search products instantly by name or category  
- 📦 **Product Detail Page:** View details with `/product/:id` dynamic route  
- 🛍️ **Cart Management:** Add, remove, or update item quantities  
- 💳 **Checkout Page:** Review cart and simulate order placement  
- ✅ **Order Confirmation:** Displays order summary and shipping details  
- 🎨 **Responsive Design:** Built entirely with Tailwind CSS  
- ⚡ **Fast Builds:** Optimized with Vite for better performance  

---

## 🛠️ Tech Stack

| Technology | Description |
|-------------|-------------|
| ⚛️ **React.js** | Frontend UI library |
| 🧰 **Redux Toolkit** | Global state management |
| 🚦 **React Router DOM** | Navigation and routing |
| 🎨 **Tailwind CSS** | Styling framework |
| 🧩 **React Icons** | Icon components |
| ⚡ **Vite** | Build tool and dev server |
| 🧹 **ESLint** | Linting and best practices |

---

## 📦 Installation & Setup

### 🔹 Prerequisites
Make sure you have installed:
- **Node.js** ≥ 18.x  
- **npm** (comes with Node.js)

Check versions:
```bash
node -v
npm -v

### Install Dependencies
npm install


Or manually:

npm install @reduxjs/toolkit @tailwindcss/vite react react-dom react-icons react-redux react-router-dom tailwindcss
npm install -D vite @vitejs/plugin-react eslint @eslint/js eslint-plugin-react-hooks eslint-plugin-react-refresh globals @types/react @types/react-dom

🔹 Run Development Server
npm run dev


Then open your browser at: http://localhost:5173

🔹 Build for Production
npm run build

🔹 Preview Production Build
npm run preview

📁 Folder Structure
src/
 ┣ assets/
 ┃ ┗ mockData.js
 ┣ components/
 ┃ ┣ Navbar.jsx
 ┃ ┣ Footer.jsx
 ┃ ┣ ProductCard.jsx
 ┃ ┣ InfoSection.jsx
 ┃ ┗ CategorySection.jsx
 ┣ pages/
 ┃ ┣ Home.jsx
 ┃ ┣ Shop.jsx
 ┃ ┣ ProductDetail.jsx
 ┃ ┣ Cart.jsx
 ┃ ┣ Checkout.jsx
 ┃ ┗ Order.jsx
 ┣ redux/
 ┃ ┗ productSlice.js
 ┣ App.jsx
 ┗ main.jsx

⚙️ Vite Configuration
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})

🧠 Concepts Demonstrated

Modular React component structure

Centralized state management via Redux Toolkit

Dynamic routing using React Router (/product/:id)

Live filtering & search feature in Redux

Reusable UI components (e.g., ProductCard, InfoSection)

Responsive design using TailwindCSS utilities


⭐ If you like this project, consider giving it a star! ⭐
Your support helps make open-source better.








