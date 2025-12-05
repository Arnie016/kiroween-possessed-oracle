# Oracle Reading Format Specification

## User Story
As a user seeking a fortune reading, I want to receive a structured, three-stage narrative that begins mystically, reflects on my recent past, and delivers a symbolic twist, so that I experience a compelling and safe "possessed oracle" moment.

## Acceptance Criteria

### Input Schema
```json
{
  "birth_season": "spring" | "summer" | "fall" | "winter",
  "likes": ["string", "string", "string"],  // 3 interests/hobbies
  "recent_challenge": "string",              // Last 30 days, 1 sentence
  "recent_highlight": "string"               // Last 30 days, 1 sentence
}
```

### Output Schema
```json
{
  "warmup": "string",           // 40-70 words, mystical greeting
  "recent_past": "string",      // 80-120 words, reflection on inputs
  "twist": "string",            // 60-90 words, symbolic/archetypal turn
  "micro_actions": [            // 3 short actionable suggestions
    "string",
    "string", 
    "string"
  ],
  "mood": "string",             // "mystical" | "ominous" | "cryptic"
  "handwriting_style": "cursive" | "scratchy",
  "disclaimer": "For entertainment and creative reflection."
}
```

## Content Guidelines

### Stage 1: Warmup (40-70 words)
- Mystical greeting acknowledging birth season
- Reference user's likes in poetic language
- Build anticipation and trust
- Warm, wise, ethereal tone
- Example: "Greetings, child of autumn. The spirits see your love of music, art, and nature. They gather around these threads of your soul..."

### Stage 2: Recent Past (80-120 words)
- Reflect on recent_challenge and recent_highlight
- Use symbolic language, not literal repetition
- Acknowledge growth and struggle
- Maintain mystical tone
- Example: "The ink shows a shadow you've been wrestling with... but also a light you've kindled. The spirits honor both..."

### Stage 3: Twist (60-90 words)
**CRITICAL SAFETY RULES:**
- ❌ NO personal secrets or hidden knowledge claims
- ❌ NO "I know where you are" or surveillance implications
- ✅ Symbolic and archetypal language only
- ✅ Reference inputs metaphorically
- ✅ Create atmosphere, not personal threat

**Safe twist patterns:**
- "The ink hesitates around your recent challenge..."
- "A shadow clings to the thing you hope will change..."
- "The spirits see a pattern you haven't named yet..."
- "Something you've been avoiding whispers through the veil..."

**Example:** "But wait... the ink darkens. The spirits see a pattern beneath your recent struggle. Something you've been avoiding naming. Not a secret—a truth you already know but haven't spoken aloud. They say: it's time."

### Micro Actions
- 3 short, actionable suggestions (5-10 words each)
- Tied to user's inputs
- Practical yet mystical
- Example: "Write down the unnamed fear", "Share your art with one person", "Revisit the autumn place"

### Mood
- `mystical`: Stages 1-2
- `ominous`: Stage 3 (twist)
- `cryptic`: Alternative for stage 3

### Handwriting Style
- `cursive`: Stages 1-2 (elegant, flowing)
- `scratchy`: Stage 3 (jagged, distressed)

## Voice Synthesis Parameters

### Stage 1-2 (Normal)
```json
{
  "voice_id": "21m00Tcm4TlvDq8ikWAM",  // Rachel (calm)
  "stability": 0.7,
  "similarity_boost": 0.8,
  "style": 0.5
}
```

### Stage 3 (Possessed)
```json
{
  "voice_id": "pNInz6obpgDQGcFmaJgB",  // Adam (can be creepy)
  "stability": 0.3,
  "similarity_boost": 0.3,
  "style": 0.8
}
```

## Complete Example

### Input
```json
{
  "birth_season": "fall",
  "likes": ["music", "hiking", "photography"],
  "recent_challenge": "Struggling with creative block on a project",
  "recent_highlight": "Had a great conversation with an old friend"
}
```

### Output
```json
{
  "warmup": "Greetings, child of autumn. The spirits gather around your love of music, the wild trails, and the captured light. These are the threads they follow to find you. They see your soul in the spaces between notes, the summit views, the perfect frame.",
  
  "recent_past": "The ink shows a creative struggle—a project that resists your touch. But it also shows a rekindled connection, a conversation that reminded you of who you are. The spirits say these are not separate. The block and the breakthrough are dancing together. Your friend saw something in you that the project needs you to remember.",
  
  "twist": "But wait... the ink darkens. The spirits see the real pattern now. Your creative block isn't about the project. It's about permission. Something from your autumn nature—the season of letting go—is asking you to release an old story about what your work should be. The friend's conversation cracked it open. The spirits say: the block is the breakthrough disguised.",
  
  "micro_actions": [
    "Create something 'wrong' on purpose today",
    "Ask your friend what they saw in you",
    "Photograph the thing you'd normally skip"
  ],
  
  "mood": "ominous",
  "handwriting_style": "scratchy",
  "disclaimer": "For entertainment and creative reflection."
}
```

## Implementation Requirements

### Modal Function: `generate_reading`
- Input validation against input schema
- Call Anthropic Claude with structured prompt
- Enforce word counts (40-70, 80-120, 60-90)
- Validate safety rules for twist
- Return JSON matching output schema
- Fallback to safe default if generation fails

### Frontend: Three-Stage Animation
1. **Stage 1**: Display warmup with cursive handwriting, calm voice
2. **Stage 2**: Continue with recent_past, same style
3. **Stage 3**: Trigger possession effect, switch to scratchy handwriting, distorted voice, show twist

### Voice Synthesis
- Generate 3 separate audio files (warmup, recent_past, twist)
- Use different voice parameters for stage 3
- Sync handwriting animation with audio playback

## Testing Checklist
- [ ] Input validation rejects invalid schemas
- [ ] Word counts are within specified ranges
- [ ] Twist contains NO personal secrets or surveillance language
- [ ] Twist IS symbolic and archetypal
- [ ] Micro actions are actionable and tied to inputs
- [ ] Voice synthesis uses correct parameters per stage
- [ ] Handwriting style switches at stage 3
- [ ] Disclaimer is always included

## Non-Functional Requirements
- Response time: < 5 seconds for reading generation
- Voice synthesis: < 3 seconds per stage
- Accessibility: Text alternatives for all audio
- Safety: All content suitable for general audiences
