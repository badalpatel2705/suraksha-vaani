# Suraksha Vaani — Voice-First Industrial Safety Assistant

> **DEMO ONLY**: All safety documents, machine checklists, and worker accounts in this repository are demonstration data only — **not** real factory-approved SOPs or medical advice. Always follow your plant supervisor and official shop-floor safety manuals.

Suraksha Vaani is a responsive, voice-first industrial safety assistant built with **React, TypeScript, Vite, and Tailwind CSS**. It requires **no external API keys or backend secrets**.

---

## Key Features

- **Machine Memory with Verified Demo Sources**: Separate `DEMO ONLY` safety documents for **CNC Lathe**, **CNC Milling**, and **Conventional Lathe**, organized into 7 safety topics per machine:
  1. Pre-Operation Safety Checks
  2. Personal Protective Equipment (PPE)
  3. Machine Guards
  4. Emergency Stop Awareness
  5. Cleaning Precautions
  6. Common Hazards
  7. Daily Safety Checks
- **Strict Scope & Supervisor Escalation**: Answers are retrieved strictly from the selected machine's documents and cite the exact source document and section. Unsupported questions (such as RPM/feed rates, G-code programming, internal electrical repairs, or medical treatment) trigger a **STOP WORK and contact your shift supervisor** directive.
- **Multilingual Voice & Text Support**: Supports **English (`en-IN`)**, **Hindi (`hi-IN`)**, and **Gujarati (`gu-IN`)** using the browser's Web Speech API (`SpeechRecognition` / `speechSynthesis`), with automatic text-input fallback when voice features are unavailable.
- **Emergency Help Without Login**: The **Emergency Help** modal (Hand Injury, Electrical Hazard, Machine Malfunction) is accessible at all times—even when signed out.
- **Demo Worker Access**: Includes local browser-session **Sign In**, **Register**, and **1-Click Demo Access** (no backend or secrets required).

---

## Local Development Setup

### Prerequisites
- **Node.js** `22+` (tested on `v24.13.0`) and **npm** `10+`
- **Google Chrome** or **Microsoft Edge** for live Web Speech API microphone input & audio output (text fallback works in any modern browser)

### Installation & Run
```bash
npm install
npm run dev
```
Open `http://localhost:5173/` in your browser.

---

## Docker Compose Startup (Windows & Linux, No API Keys Required)

Suraksha Vaani is a client-side React + TypeScript + Vite SPA served by Nginx (`1.27-alpine`). No separate database or secret API keys are required.

### Windows (PowerShell + Docker Desktop)
1. Start **Docker Desktop** and wait until the Engine is running.
2. In PowerShell inside the project root:
   ```powershell
   docker compose config
   docker compose up --build
   ```

### Linux (Docker Engine + Compose Plugin)
1. Ensure the Docker service is running (`sudo systemctl start docker`).
2. Inside the project root:
   ```bash
   docker compose config
   docker compose up --build
   ```

### Accessing & Verifying the Container
- **Application URL**: `http://localhost:5173/`
- **Healthcheck Endpoint**: `http://localhost:5173/health` (returns `ok`)
- **Check container health status**:
  ```bash
  docker compose ps
  ```
- **Run in background / stop**:
  ```bash
  docker compose up -d --build
  docker compose down
  ```

---

## Demo Login & Registration

The application opens in **1-Click Demo Access** mode by default. To test Sign In or Registration:
1. Click the **Sign Out** button in the top-right header.
2. On the **Worker Access** screen:
   - **Sign In** with the demo credentials:
     - **Worker ID / Email**: `worker@surakshavaani.demo`
     - **Demo Passcode**: `demo123`
   - Or switch to **Register** to create a local browser demo worker account.
   - Or click **1-Click Demo Access**.
   - **Emergency Help (Accessible Without Login)** remains clickable at the top of the login screen.

---

## Testing & Verification

Run the automated test suite, linter, and production build:

```bash
npm test
npm run lint
npm run build
```
