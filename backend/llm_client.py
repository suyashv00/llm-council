"""Multi-provider LLM client for free-tier models."""

import os
import httpx
from typing import List, Dict, Any, Optional
from dotenv import load_dotenv

load_dotenv()

# API Keys
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
MISTRAL_API_KEY = os.getenv("MISTRAL_API_KEY")
GROQ_QWEN_API_KEY = os.getenv("GROQ_QWEN_API_KEY")
GROQ_GPT_OSS_API_KEY = os.getenv("GROQ_GPT_OSS_API_KEY")
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

# Provider-specific imports
try:
    from google import genai
    GEMINI_AVAILABLE = True
except ImportError:
    GEMINI_AVAILABLE = False
    print("Warning: google-genai not installed. Gemini models will not be available.")

try:
    from groq import Groq
    GROQ_AVAILABLE = True
except ImportError:
    GROQ_AVAILABLE = False
    print("Warning: groq not installed. Groq models will not be available.")

try:
    from mistralai import Mistral
    MISTRAL_AVAILABLE = True
except ImportError:
    MISTRAL_AVAILABLE = False
    print("Warning: mistralai not installed. Mistral models will not be available.")


# Model to provider mapping
MODEL_PROVIDER_MAP = {
    "gemini-2.5-flash-lite": "gemini",
    "mistral-large-2512": "mistral",
    "qwen/qwen3-32b": "groq_qwen",
    "openai/gpt-oss-120b": "groq_gpt",
}


async def query_model(
    model: str,
    messages: List[Dict[str, str]],
    timeout: float = 120.0
) -> Optional[Dict[str, Any]]:
    """
    Query a single model via its native provider API.

    Args:
        model: Model identifier (e.g., "gemini-2.5-flash-lite")
        messages: List of message dicts with 'role' and 'content'
        timeout: Request timeout in seconds

    Returns:
        Response dict with 'content' and optional 'reasoning_details', or None if failed
    """
    provider = MODEL_PROVIDER_MAP.get(model)
    
    print(f"[LLM] Querying {model} (provider: {provider})")
    
    if provider is None:
        print(f"[LLM] Error: Unknown model {model}")
        return None
    
    try:
        if provider == "gemini":
            result = await _query_gemini(model, messages, timeout)
            print(f"[LLM] Gemini response for {model}: {'SUCCESS' if result else 'FAILED'}")
            return result
        elif provider == "mistral":
            result = await _query_mistral(model, messages, timeout)
            print(f"[LLM] Mistral response for {model}: {'SUCCESS' if result else 'FAILED'}")
            return result
        elif provider == "groq_qwen":
            result = await _query_groq_qwen(model, messages, timeout)
            print(f"[LLM] Groq (Qwen) response for {model}: {'SUCCESS' if result else 'FAILED'}")
            return result
        elif provider == "groq_gpt":
            result = await _query_groq_gpt(model, messages, timeout)
            print(f"[LLM] Groq (GPT-OSS) response for {model}: {'SUCCESS' if result else 'FAILED'}")
            return result
        else:
            print(f"[LLM] Error: Unsupported provider {provider}")
            return None
    except Exception as e:
        print(f"[LLM] Error querying model {model}: {e}")
        return None


async def _query_gemini(
    model: str,
    messages: List[Dict[str, str]],
    timeout: float
) -> Optional[Dict[str, Any]]:
    """Query Gemini API."""
    if not GEMINI_AVAILABLE or not GEMINI_API_KEY:
        print(f"[Gemini] Error: Gemini API not configured (AVAILABLE: {GEMINI_AVAILABLE}, HAS_KEY: {bool(GEMINI_API_KEY)})")
        return None
    
    try:
        # Convert messages to Gemini format (simple string for single user message)
        content = messages[-1]['content'] if messages else ""
        
        client = genai.Client(api_key=GEMINI_API_KEY)
        response = client.models.generate_content(
            model=model,
            contents=content
        )
        
        print(f"[Gemini] Successfully queried {model}")
        return {
            'content': response.text,
            'reasoning_details': None
        }
    except Exception as e:
        print(f"[Gemini] API error for {model}: {e}")
        return None


async def _query_mistral(
    model: str,
    messages: List[Dict[str, str]],
    timeout: float
) -> Optional[Dict[str, Any]]:
    """Query Mistral API."""
    if not MISTRAL_AVAILABLE or not MISTRAL_API_KEY:
        print(f"[Mistral] Error: Mistral API not configured (AVAILABLE: {MISTRAL_AVAILABLE}, HAS_KEY: {bool(MISTRAL_API_KEY)})")
        return None
    
    try:
        client = Mistral(api_key=MISTRAL_API_KEY)
        
        chat_response = client.chat.complete(
            model=model,
            messages=messages
        )
        
        print(f"[Mistral] Successfully queried {model}")
        return {
            'content': chat_response.choices[0].message.content,
            'reasoning_details': None
        }
    except Exception as e:
        print(f"[Mistral] API error for {model}: {e}")
        return None


# async def _query_groq(
#     model: str,
#     messages: List[Dict[str, str]],
#     timeout: float
# ) -> Optional[Dict[str, Any]]:
#     """Query Groq API."""
#     if not GROQ_AVAILABLE or not GROQ_API_KEY:
#         print(f"[Groq] Error: Groq API not configured (AVAILABLE: {GROQ_AVAILABLE}, HAS_KEY: {bool(GROQ_API_KEY)})")
#         return None
    
#     try:
#         client = Groq(api_key=GROQ_API_KEY)
        
#         completion = client.chat.completions.create(
#             model=model,
#             messages=messages,
#             reasoning_format="hidden"
#         )
        
#         print(f"[Groq] Successfully queried {model}")
#         return {
#             'content': completion.choices[0].message.content,
#             'reasoning_details': None
#         }
#     except Exception as e:
#         print(f"[Groq] API error for {model}: {e}")
#         return None
async def _query_groq_qwen(
    model: str,
    messages: List[Dict[str, str]],
    timeout: float = 120.0
) -> Optional[Dict[str, Any]]:
    """Query Groq API for Qwen model"""
    if not GROQ_AVAILABLE or not GROQ_QWEN_API_KEY:
        print(f"[Groq-Qwen] Error: Groq API not configured (AVAILABLE: {GROQ_AVAILABLE}, HAS_KEY: {bool(GROQ_QWEN_API_KEY)})")
        return None
    
    try:
        from groq import AsyncGroq
        
        print(f"[Groq-Qwen] Querying {model} using GROQ_QWEN_API_KEY")
        
        client = AsyncGroq(api_key=GROQ_QWEN_API_KEY)
        response = await client.chat.completions.create(
            model=model,
            messages=messages,
            reasoning_format= "hidden"
        )
        
        print(f"[Groq-Qwen] Successfully queried {model}")
        return {
            'content': response.choices[0].message.content,
            'reasoning_details': None
        }
    except Exception as e:
        print(f"[Groq-Qwen] API error for {model}: {e}")
        return None


async def _query_groq_gpt(
    model: str,
    messages: List[Dict[str, str]],
    timeout: float = 120.0
) -> Optional[Dict[str, Any]]:
    """Query Groq API for GPT-OSS model"""
    if not GROQ_AVAILABLE or not GROQ_GPT_OSS_API_KEY:
        print(f"[Groq-GPT] Error: Groq API not configured (AVAILABLE: {GROQ_AVAILABLE}, HAS_KEY: {bool(GROQ_GPT_OSS_API_KEY)})")
        return None
    
    try:
        from groq import AsyncGroq
        
        print(f"[Groq-GPT] Querying {model} using GROQ_GPT_OSS_API_KEY")
        
        client = AsyncGroq(api_key=GROQ_GPT_OSS_API_KEY)
        response = await client.chat.completions.create(
            model=model,
            messages=messages
        )
        
        print(f"[Groq-GPT] Successfully queried {model}")
        return {
            'content': response.choices[0].message.content,
            'reasoning_details': None
        }
    except Exception as e:
        print(f"[Groq-GPT] API error for {model}: {e}")
        return None

async def query_models_parallel(
    models: List[str],
    messages: List[Dict[str, str]]
) -> Dict[str, Optional[Dict[str, Any]]]:
    """
    Query multiple models in parallel.

    Args:
        models: List of model identifiers
        messages: List of message dicts to send to each model

    Returns:
        Dict mapping model identifier to response dict (or None if failed)
    """
    import asyncio

    # Create tasks for all models
    tasks = [query_model(model, messages) for model in models]

    # Wait for all to complete
    responses = await asyncio.gather(*tasks)

    # Map models to their responses
    return {model: response for model, response in zip(models, responses)}
