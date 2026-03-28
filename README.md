<div align="center">
  <img src="public/icons/icon128.png" alt="TaskBoard Logo" width="80" height="80">
  <br />
  <h1>TaskBoard Browser Extension</h1>
  <p>
    <strong>A beautiful, minimal, and modern task management browser extension.</strong>
  </p>
  <p>
    React 19 ⋅ TypeScript ⋅ Tailwind CSS v4 ⋅ Manifest V3
  </p>
</div>

---

TaskBoard is a streamlined task manager that lives right inside your browser popup. Designed with a premium dark-mode, glassmorphic UI, it helps you manage your daily workflow with zero friction. Whether you're using Chrome or Firefox, TaskBoard runs natively via a modern Manifest V3 architecture.

## ✨ Key Features

- **Cross-Browser Compatibility**: Runs seamlessly on Google Chrome, Mozilla Firefox, Microsoft Edge, and Brave (Manifest V3).
- **Persistent Local Storage**: Utilizes the secure `browser.storage.local` API. Your data stays completely private and secure within your browser.
- **Priority Labeling**: Categorize your tasks visually by setting them to High 🔴, Medium 🟡, or Low 🟢 priority.
- **Smart Filtering**: Filter tasks by `All`, `Active`, or `Done` to focus purely on what needs your attention right now.
- **Premium Aesthetics**: Engineered with Tailwind CSS v4 featuring deep charcoal dark mode, glassy card surfaces, micro-interactions, and smooth UI animations.

## 🛠️ Built With

- **[React 19](https://react.dev/)** - Frontend UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Static type checking
- **[Tailwind CSS v4](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Vite](https://vitejs.dev/)** - Next-generation frontend tooling
- **[vite-plugin-web-extension](https://github.com/aklinker1/vite-plugin-web-extension)** - Build engine for browser extensions
- **[webextension-polyfill](https://github.com/mozilla/webextension-polyfill)** - Cross-browser Promise-based API standard (Mozilla)

## 🚀 Getting Started

If you want to build the extension from source, follow these steps:

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `yarn`

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/smsh119/taskboard-browser-extension.git
   cd taskboard-browser-extension
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Development Mode (HMR)**
   Start the development server. The `vite-plugin-web-extension` brings full Hot Module Replacement (HMR) to extension development.
   ```bash
   npm run dev
   ```

## 🏗️ Building for Production

This project compiles separate, optimized builds tailored precisely for Chrome and Firefox requirements.

**To build for Google Chrome (and Chromium browsers):**
```bash
npm run build:chrome
```
> *Outputs to the `dist/chrome/` directory.*

**To build for Mozilla Firefox:**
```bash
npm run build:firefox
```
> *Outputs to the `dist/firefox/` directory.*

---

## 📦 Loading the Extension into Your Browser

### Google Chrome / Microsoft Edge / Brave
1. Compile the Chrome build (`npm run build:chrome`).
2. Open your browser and navigate to `chrome://extensions` (or `edge://extensions`).
3. Toggle on **Developer mode** in the top-right corner.
4. Click the **Load unpacked** button.
5. Select the `dist/chrome` folder inside this project directory.

### Mozilla Firefox
1. Compile the Firefox build (`npm run build:firefox`).
2. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`.
3. Click the **Load Temporary Add-on...** button.
4. Select the `manifest.json` file located inside the `dist/firefox/` directory.
