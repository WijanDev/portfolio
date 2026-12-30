# 👨‍💻 VS Code Portfolio

> An interactive developer portfolio built to resemble Visual Studio Code.

[![React](https://img.shields.io/badge/React-19-blue?logo=react&style=for-the-badge)](https://react.dev)
[![TanStack Start](https://img.shields.io/badge/TanStack_Start-1.x-red?logo=react&style=for-the-badge)](https://tanstack.com/start)
[![Vite](https://img.shields.io/badge/Vite-8-purple?logo=vite&style=for-the-badge)](https://vitejs.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript&style=for-the-badge)](https://www.typescriptlang.org)

Welcome to my portfolio! This isn't just a static list of projects; it's a fully functional web application designed to emulate the experience of the **VS Code IDE**.

## 🚀 Features

### 🎨 Authentic VS Code Experience
- **Activity Bar**: Functional navigation between Explorer, Search, Source Control (GitHub link), and Debugger.
- **Sidebar & Mobile Drawer**: Interactive file explorer with collapsible folders on desktop and a Vaul drawer on mobile.
- **Tabs System**: Open and switch between multiple "files" (pages).
- **Status Bar & Theme Toggle**: Live layout info and theme switching.

### ⚡ Technical Highlights
- **Syntax Highlighting**: Custom `JsonCode` and `CssCode` components to render data with theme-accurate coloring.
- **Interactive Debugger**: A `/debug` route that simulates a live debugging session with real-time variable updates.
- **Dynamic Routing**: Powered by **TanStack Start** and **TanStack Router** for file-based routing that mirrors the file explorer structure.
- **Contact Form**: Zod-validated TanStack Start server function (`src/server/send-email.ts`) powered by Brevo (`@getbrevo/brevo`).
- **Styling**: Tailwind CSS 4 paired with VS Code CSS theme variables (`src/styles.css`) and Shadcn/Radix UI primitives.

## 🛠️ Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/WijanDev/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm ci --ignore-scripts
   ```

3. **Available commands**
   ```bash
   npm run dev            # Start local dev server on http://localhost:3000
   npm test               # Run Vitest suite
   npm run test:coverage  # Run tests with v8 coverage (coverage/lcov.info)
   npm run typecheck      # Run TypeScript type checking (tsc --noEmit)
   npm run build          # Build production bundle (Vite + Nitro)
   npm run preview        # Preview production build
   ```

## 📂 Project Structure

```text
src/
├── components/       # UI Components (ActivityBar, Sidebar, Tabs, JsonCode, CssCode...)
├── routes/           # File-based TanStack Router routes (__root, index, projects, contact, package, debug)
├── server/           # TanStack Start server function & Brevo email service
├── lib/              # Shared utilities
├── router.tsx        # Router configuration
├── routeTree.gen.ts  # Generated route tree
└── styles.css        # VS Code theme variables and Tailwind 4 styles
tests/
├── components/       # Component unit tests
├── routes/           # Route tests
├── server/           # Server function & email service tests
└── scaffold/         # Workflow, CI, and governance contract tests
```

## 📚 Documentation & Workflow

- Architecture, stack, and workflow index: [`docs/docs.md`](docs/docs.md)
- Agent operating contract: [`AGENTS.md`](AGENTS.md) and [`.agents/`](.agents/README.md)

---

*Built with ❤️ by Wijan Ruiz Mok*
