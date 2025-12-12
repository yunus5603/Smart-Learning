"""
Groq AI Client Wrapper
Handles all interactions with Groq's LLM API
"""
import os
import json
from typing import Optional, Dict, Any, List
from groq import Groq
from app.core.config import settings


class GroqClient:
    """Wrapper for Groq API interactions"""
    
    def __init__(self):
        """Initialize Groq client"""
        self.client = Groq(api_key=settings.GROQ_API_KEY)
        self.model = "llama-3.3-70b-versatile"
        self.default_temperature = 0.7
        
    async def generate_completion(
        self,
        prompt: str,
        system_prompt: Optional[str] = None,
        temperature: float = None,
        max_tokens: int = 4000,
        json_mode: bool = False
    ) -> str:
        """
        Generate a completion from Groq
        
        Args:
            prompt: User prompt
            system_prompt: System instructions
            temperature: Randomness (0-2)
            max_tokens: Maximum response length
            json_mode: Force JSON output
            
        Returns:
            Generated text or JSON string
        """
        try:
            messages = []
            
            if system_prompt:
                messages.append({
                    "role": "system",
                    "content": system_prompt
                })
            
            messages.append({
                "role": "user",
                "content": prompt
            })
            
            # Prepare request parameters
            params = {
                "model": self.model,
                "messages": messages,
                "temperature": temperature or self.default_temperature,
                "max_tokens": max_tokens,
            }
            
            # Enable JSON mode if requested
            if json_mode:
                params["response_format"] = {"type": "json_object"}
            
            # Make API call
            response = self.client.chat.completions.create(**params)
            
            return response.choices[0].message.content
            
        except Exception as e:
            print(f"Groq API Error: {str(e)}")
            raise Exception(f"Failed to generate content: {str(e)}")
    
    async def generate_json(
        self,
        prompt: str,
        system_prompt: Optional[str] = None,
        temperature: float = None
    ) -> Dict[str, Any]:
        """
        Generate JSON response from Groq
        
        Args:
            prompt: User prompt
            system_prompt: System instructions
            temperature: Randomness
            
        Returns:
            Parsed JSON object
        """
        try:
            # Ensure prompt asks for JSON
            if "json" not in prompt.lower():
                prompt = f"{prompt}\n\nProvide your response as valid JSON."
            
            response = await self.generate_completion(
                prompt=prompt,
                system_prompt=system_prompt,
                temperature=temperature,
                json_mode=True
            )
            
            # Parse JSON
            return json.loads(response)
            
        except json.JSONDecodeError as e:
            print(f"JSON Parse Error: {str(e)}")
            print(f"Response: {response}")
            raise Exception("Failed to parse AI response as JSON")
    
    async def generate_with_context(
        self,
        prompt: str,
        user_context: Dict[str, Any],
        system_prompt: Optional[str] = None,
        temperature: float = None,
        json_mode: bool = False
    ) -> str:
        """
        Generate completion with user context
        
        Args:
            prompt: Base prompt
            user_context: User preferences, learning style, etc.
            system_prompt: System instructions
            temperature: Randomness
            json_mode: Force JSON output
            
        Returns:
            Generated content
        """
        # Build context-aware prompt
        context_prompt = self._build_context_prompt(prompt, user_context)
        
        return await self.generate_completion(
            prompt=context_prompt,
            system_prompt=system_prompt,
            temperature=temperature,
            json_mode=json_mode
        )
    
    def _build_context_prompt(self, base_prompt: str, user_context: Dict[str, Any]) -> str:
        """
        Enhance prompt with user context
        
        Args:
            base_prompt: Original prompt
            user_context: User preferences and background
            
        Returns:
            Enhanced prompt
        """
        context_parts = []
        
        # Learning style
        if user_context.get("learning_style"):
            context_parts.append(f"Learning style: {user_context['learning_style']}")
        
        # Interests/background
        if user_context.get("interests"):
            interests = ", ".join(user_context["interests"])
            context_parts.append(f"Interests: {interests}")
        
        # Entertainment preferences (for themed content)
        if user_context.get("entertainment_preferences"):
            themes = ", ".join(user_context["entertainment_preferences"])
            context_parts.append(f"Use examples and analogies from: {themes}")
        
        # Preferred format
        if user_context.get("preferred_formats"):
            formats = ", ".join(user_context["preferred_formats"])
            context_parts.append(f"Preferred formats: {formats}")
        
        # Session length (affects content depth)
        if user_context.get("session_length"):
            context_parts.append(f"Session length: {user_context['session_length']}")
        
        # Completed topics (for building on existing knowledge)
        if user_context.get("completed_topics"):
            topics = ", ".join(user_context["completed_topics"][:5])  # Last 5
            context_parts.append(f"Previously learned: {topics}")
        
        # Build final prompt
        if context_parts:
            context_str = "\n".join([f"- {part}" for part in context_parts])
            return f"""User Context:
{context_str}

{base_prompt}

Remember to tailor the content to the user's learning style and use relevant examples from their interests."""
        
        return base_prompt


# Global instance
groq_client = GroqClient()
