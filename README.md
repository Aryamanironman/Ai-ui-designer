# AI UI Designer

Production-quality web app that turns prompts into **React + Tailwind** UI components, with a **live preview** and **editable code**.

## Tech stack
- Frontend: React (Vite) + Tailwind CSS + Monaco Editor
- Backend: Node/Express proxy (keeps secrets off the client)
- LLM: NVIDIA (OpenAI-compatible) chat completions

## Setup

### 1) Backend env
Copy the example env file:

```bash
copy backend\.env.example backend\.env
```

Edit `backend/.env`:
- `NVIDIA_API_KEY`: your NVIDIA key (never commit)
- `NVIDIA_BASE_URL`: default `https://integrate.api.nvidia.com/v1`
- `NVIDIA_MODEL`: model id (default `meta/llama-3.1-8b-instruct`)

### 2) Install dependencies

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 3) Run dev

```bash
npm run dev
```

Frontend runs on Vite (and proxies `/api/*` to the backend).

## Notes on safety
- Generated code is **not executed in the main app**.\n- Preview runs in a sandboxed `iframe` and blocks common unsafe patterns.\n- The backend prompt instructs the model to return **JSON only** and a single default-export component.\n+
