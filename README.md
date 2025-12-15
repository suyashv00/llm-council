# LLM Council (Free-Tier Edition)

![llmcouncil](header.jpg)

This project is inspired by **Andrej Karpathy’s LLM Council**  
👉 https://github.com/karpathy/llm-council

The core idea remains the same:

> Instead of asking a single Large Language Model (LLM), ask a **council of LLMs**, let them critique each other, and then synthesize a higher-quality final answer.

This fork **reimplements the same architecture using free-tier LLM APIs**, making the project accessible to **students, indie developers, startups, and researchers** without recurring API costs.

---

## 🧠 What Problem Does LLM Council Solve?

Single-model systems suffer from:
- Model bias
- Hallucinations
- Over-reliance on one vendor
- Limited perspective

**LLM Council** addresses this by:
1. Collecting **independent first opinions**
2. Letting models **review and rank each other**
3. Producing a **final synthesized answer** via a Chairman model

This dramatically improves **answer robustness, diversity, and reasoning quality**.

---

## 🆕 What’s Different in This Version?

### Original (Karpathy)
- Premium models (GPT-5.1, Gemini Pro, Claude, Grok)
- Single OpenRouter API key
- Paid usage

### This Fork (Free-Tier)
- **Free-tier APIs only**
- Multiple providers (Google, Mistral, Groq, OpenRouter)
- Zero recurring cost
- Same UI and architecture

---

## 🔄 Council Workflow

1. **Stage 1 – First Opinions**  
   The user query is sent to all council models independently.  
   Responses are displayed side-by-side in tabs.

2. **Stage 2 – Review & Ranking**  
   Each model reviews the *other* models’ outputs (identities anonymized) and ranks them by accuracy and insight.

3. **Stage 3 – Final Answer (Chairman)**  
   A designated Chairman model synthesizes all responses into a single final answer.

---

## 🤖 Models Used (Free-Tier)

```python
COUNCIL_MODELS = [
    "gemini-2.5-flash-lite",   # Google Gemini
    "mistral-large-2512",      # Mistral AI
    "qwen/qwen3-32b",          # Groq (Qwen)
    "openai/gpt-oss-120b",     # Groq or Openouter
]

CHAIRMAN_MODEL = "gemini-2.5-flash-lite"


## Setup

### 1. Install Dependencies

The project uses [uv](https://docs.astral.sh/uv/) for project management.

**Backend:**
```bash
uv sync
```

**Frontend:**
```bash
cd frontend
npm install
cd ..
```

### 2. Configure API Key

Create a `.env` file in the project root:
1. GEMINI_API_KEY=your_gemini_key
2. MISTRAL_API_KEY=your_mistral_key
3. GROQ_QWEN_API_KEY=your_qwen_specific_key (optional) 
4. GROQ_GPT_OSS_API_KEY=your_gpt_oss_specific_key (optional) #for avoiding api errors
Refer .env-example file

### 3. Configure Models (Optional)

Edit `backend/config.py` to customize the council:

```python
COUNCIL_MODELS = [
    "gemini-2.5-flash-lite",      # Google Gemini
    "mistral-large-2512",          # Mistral AI
    "qwen/qwen3-32b",              # Groq (Qwen)
    "openai/gpt-oss-120b",         # Groq (GPT-OSS)
]
CHAIRMAN_MODEL = "gemini-2.5-flash-lite"
```

## Running the Application

**Option 1: Use the start script**
```bash
./start.sh
```

**Option 2: Run manually**

Terminal 1 (Backend):
```bash
uv run python -m backend.main
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
```

Then open http://localhost:5173 in your browser.

## Tech Stack

- **Backend:** FastAPI (Python 3.10+), async httpx, OpenRouter API
- **Frontend:** React + Vite, react-markdown for rendering
- **Storage:** JSON files in `data/conversations/`
- **Package Management:** uv for Python, npm for JavaScript