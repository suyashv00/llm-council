"""Configuration for the LLM Council."""

import os
from dotenv import load_dotenv

load_dotenv()

# API Keys for different providers
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
MISTRAL_API_KEY = os.getenv("MISTRAL_API_KEY")
GROQ_QWEN_API_KEY = os.getenv("GROQ_QWEN_API_KEY")
GROQ_GPT_OSS_API_KEY = os.getenv("GROQ_GPT_OSS_API_KEY")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

# Council members - free-tier models from different providers
COUNCIL_MODELS = [
    "gemini-2.5-flash-lite",      # Google Gemini
    "mistral-large-2512",          # Mistral AI
    "qwen/qwen3-32b",              # Groq (Qwen)
    "openai/gpt-oss-120b",         # Groq (GPT-OSS)
]

# Chairman model - synthesizes final response (using Gemini for fast synthesis)
CHAIRMAN_MODEL = "gemini-2.5-flash-lite"

# Data directory for conversation storage
DATA_DIR = "data/conversations"
