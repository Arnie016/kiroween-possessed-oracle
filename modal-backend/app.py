"""
Modal backend for The Possessed Oracle
Handles AI narrative generation and ElevenLabs voice synthesis
"""
import modal
import os
from typing import Dict, Any
import json

app = modal.App("possessed-oracle")

# Image with all dependencies
image = modal.Image.debian_slim().pip_install(
    "fastapi",
    "elevenlabs",
    "openai"
)

@app.function(
    image=image,
    secrets=[
        modal.Secret.from_name("elevenlabs-secret"),
        modal.Secret.from_name("openai-secret")
    ],
    timeout=30
)
@modal.web_endpoint(method="POST")
def generate_reading(user_input: Dict[str, Any]) -> Dict[str, Any]:
    """
    Generate a three-stage fortune reading following oracle-reading-format.md spec
    """
    from openai import OpenAI
    
    client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY", ""))
    
    # Extract and validate input
    birth_season = user_input.get("birth_season", "fall")
    likes = user_input.get("likes", ["mystery", "creativity", "exploration"])
    recent_challenge = user_input.get("recent_challenge", "facing uncertainty")
    recent_highlight = user_input.get("recent_highlight", "a moment of clarity")
    intensity = user_input.get("intensity", "spooky")
    
    # Safety rules
    safety_rules = """
CRITICAL SAFETY RULES:
- NO personal secrets or surveillance language
- NO "I know where you are" or "I'm watching you"
- Use ONLY symbolic and archetypal language
- Reference inputs metaphorically, not literally
- Create insight, not fear
"""
    
    # Adjust tone based on intensity
    intensity_guidance = {
        "gentle": "Keep the twist subtle and comforting. Focus on gentle insights and supportive language.",
        "spooky": "Create atmospheric tension with symbolic darkness. Balance mystery with insight.",
        "unhinged": "Amplify the dramatic tension and urgency. Use more intense metaphors while staying symbolic and safe."
    }
    tone_instruction = intensity_guidance.get(intensity, intensity_guidance["spooky"])
    
    prompt = f"""You are a mystical oracle generating a SHORT, screen-fitting fortune reading.

USER INPUT:
- Birth season: {birth_season}
- Likes: {', '.join(likes)}
- Recent challenge: {recent_challenge}
- Recent highlight: {recent_highlight}
- Intensity: {intensity}

{safety_rules}

TONE GUIDANCE: {tone_instruction}

Generate a CONCISE reading with THREE SHORT stages:

STAGE 1 - GREETING (20-30 words):
Brief mystical greeting. Acknowledge their season.

STAGE 2 - PROGNOSTICATION (30-40 words):
Short symbolic insight about their challenge and highlight. Be poetic and mysterious.

STAGE 3 - TWIST + QUOTE (25-35 words):
Dark revelation + end with a mystical quote in quotes.
Example: "The spirits whisper: 'What you seek is seeking you.'"

MICRO ACTIONS (3 items, 3-5 words each):
Ultra-short actionable suggestions.

CRITICAL: Keep it SHORT so it fits on screen!

Return ONLY valid JSON (no markdown):
{{
  "warmup": "20-30 word greeting",
  "recent_past": "30-40 word prognostication",
  "twist": "25-35 word revelation with quote",
  "micro_actions": ["3-5 words", "3-5 words", "3-5 words"],
  "mood": "ominous",
  "handwriting_style": "scratchy",
  "disclaimer": "For entertainment only."
}}"""

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            max_tokens=800,
            messages=[
                {"role": "system", "content": "You are a mystical oracle. Always respond with valid JSON only, no markdown."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.8
        )
        
        content = response.choices[0].message.content.strip()
        
        # Remove markdown code blocks if present
        if content.startswith("```"):
            content = content.split("```")[1]
            if content.startswith("json"):
                content = content[4:]
        
        reading_data = json.loads(content)
        return reading_data
        
    except Exception as e:
        print(f"Error generating reading: {e}")
        # Safe fallback
        return {
            "warmup": f"Greetings, child of {birth_season}. The spirits gather around your love of {', '.join(likes[:2])}. These are the threads they follow to find you.",
            "recent_past": f"The ink shows your recent challenge: {recent_challenge}. But it also shows your highlight: {recent_highlight}. The spirits say these are not separate—they are two faces of the same transformation.",
            "twist": "The ink darkens. The spirits see the real pattern now. What you call a challenge is actually a threshold. What you call a highlight is the key. They say: you already know what comes next.",
            "micro_actions": [
                "Name the unnamed pattern",
                "Trust the threshold moment", 
                "Act on the highlight's lesson"
            ],
            "mood": "ominous",
            "handwriting_style": "scratchy",
            "disclaimer": "For entertainment and creative reflection."
        }


@app.function(
    image=image,
    secrets=[
        modal.Secret.from_name("elevenlabs-secret"),
        modal.Secret.from_name("openai-secret")
    ],
    timeout=60
)
@modal.web_endpoint(method="POST")
def analyze_camera_frame(data: Dict[str, Any]) -> Dict[str, Any]:
    """
    Analyze camera frame using GPT-4 Vision to understand what user is doing
    Detects: darkness, faces, emotions, actions
    """
    from openai import OpenAI
    import base64
    
    client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))
    
    # Get base64 image from request
    image_data = data.get("image", "")
    
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "system",
                    "content": """You are a mystical oracle analyzing a webcam feed. Respond with ONE of these categories:
- DARKNESS: if the image is very dark or mostly black
- FACE_HAPPY: if you see a smiling/happy face
- FACE_SCARED: if you see a scared/worried face
- FACE_NEUTRAL: if you see a neutral face
- HOLDING_PAPER: if holding white paper
- WAVING: if waving at camera
- READING: if reading something
- MULTIPLE_PEOPLE: if multiple faces
- NO_FACE: if no face visible
Respond with ONLY the category, nothing else."""
                },
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:image/jpeg;base64,{image_data}"
                            }
                        },
                        {
                            "type": "text",
                            "text": "Analyze this image and respond with ONE category."
                        }
                    ]
                }
            ],
            max_tokens=20
        )
        
        action = response.choices[0].message.content.strip()
        
        # Map to user-friendly messages
        messages = {
            "DARKNESS": "🌑 The darkness embraces you...",
            "FACE_HAPPY": "😊 Your smile brightens the spirits",
            "FACE_SCARED": "😰 Fear feeds the oracle...",
            "FACE_NEUTRAL": "🧘 Calm and ready",
            "HOLDING_PAPER": "📄 Paper detected",
            "WAVING": "👋 Greetings, seeker",
            "READING": "📖 Absorbing the words",
            "MULTIPLE_PEOPLE": "👥 Multiple souls present",
            "NO_FACE": "👻 Where did you go?"
        }
        
        return {
            "action": action,
            "message": messages.get(action, "Observing..."),
            "detected": True,
            "is_dark": action == "DARKNESS",
            "has_face": "FACE" in action or action == "WAVING"
        }
        
    except Exception as e:
        print(f"Vision analysis error: {e}")
        return {
            "action": "unknown",
            "message": "Observing...",
            "detected": False,
            "is_dark": False,
            "has_face": False
        }


@app.function(
    image=image,
    secrets=[modal.Secret.from_name("elevenlabs-secret")],
    timeout=300
)
@modal.web_endpoint(method="POST")
def synthesize_voice(data: Dict[str, Any]) -> bytes:
    """
    Convert text to speech using ElevenLabs
    """
    from elevenlabs import ElevenLabs
    
    text = data.get("text", "")
    is_possessed = data.get("is_possessed", False)
    
    client = ElevenLabs(api_key=os.environ.get("ELEVENLABS_API_KEY"))
    
    # Voice IDs
    if is_possessed:
        voice_id = "Kdml8PEmIIjBLQIzfejO"  # Creepy
        stability = 0.3
        similarity_boost = 0.3
    else:
        voice_id = "xYWUvKNK6zWCgsdAK7Wi"  # Mystical
        stability = 0.7
        similarity_boost = 0.8
    
    try:
        audio = client.generate(
            text=text,
            voice=voice_id,
            model="eleven_monolingual_v1",
            voice_settings={
                "stability": stability,
                "similarity_boost": similarity_boost
            }
        )
        
        # Convert generator to bytes
        audio_bytes = b"".join(audio)
        return audio_bytes
        
    except Exception as e:
        print(f"ElevenLabs error: {e}")
        return b""
