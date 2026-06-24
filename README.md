# 🛒 Full-Stack MERN E-Commerce Platform

<!-- Badges to look professional -->
![MERN Stack](https://img.shields.io/badge/Stack-MERN-blue.svg)
![TypeScript](https://img.shields.io/badge/Language-TypeScript-blue)
![License](https://img.shields.io/badge/License-MIT-green.svg)
![Status](https://img.shields.io/badge/Status-In--Development-orange)

---

## 🎯 About The Project

This is an enterprise-grade, production-ready Full-Stack E-Commerce application architected with the robust **MERN Stack** (MongoDB, Express.js, React, Node.js) and strictly typed with **TypeScript** across both client and server layers. 

In modern web development, managing massive scalable applications requires a clean structure. To solve this, the project implements a **Monorepo Workflow** where the API Gateway (backend) and the User Interface (frontend) reside in the same repository but operate as independent micro-modules. This ensures seamless code sharing, rapid deployment, and uniform environment control.

### 🌐 Core Overview & System Flow
The application bridges the gap between high-performance client interaction and secure, event-driven server execution. 

* **The Client Side** leverages React 18 powered by Vite for instant rendering, coupled with the React Context API to handle continuous state preservation for shopping carts and sensitive authentication sessions.
* **The Server Side** acts as a stateless RESTful API engine utilizing Express and TypeScript, executing strict JWT middleware validation, relational Mongoose database modeling, and decoupled asynchronous tasks like email automation.

---

## 📂 Project Architecture

```text
mern-ecommerce/
├── 📁 backend/       # Node.js, Express & TypeScript Server (API)
├── 📁 frontend/      # React, Vite & TypeScript Client (UI)
└── 📄 .gitignore     # Centralized Git ignore rules
