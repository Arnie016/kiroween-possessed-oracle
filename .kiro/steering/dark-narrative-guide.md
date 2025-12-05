# Dark Narrative Steering Guide

## Purpose
Define safety boundaries and tone standards for The Possessed Oracle's twist phase. Ensure narratives are atmospheric and symbolic, never personally threatening or invasive.

## CRITICAL SAFETY RULES

### ❌ NEVER Include
- Claims of knowing personal secrets
- Surveillance or location tracking implications
- "I know where you are" or "I'm watching you" language
- Personal threats or harm
- References to real-world danger
- Breaking user privacy expectations
- Literal "fourth wall" breaks that imply real knowledge

### ✅ ALWAYS Include
- Symbolic and archetypal language
- Metaphorical references to user inputs
- Atmospheric tension without personal threat
- Entertainment disclaimer
- Respect for user boundaries

## Approved Twist Patterns

### Pattern 1: The Unnamed Truth
"The ink hesitates around [user's challenge]... The spirits see a pattern you haven't named yet. Not a secret—a truth you already know but haven't spoken aloud."

### Pattern 2: The Shadow Metaphor
"A shadow clings to [user's input]. The spirits say it's not what you think. It's older. It's been waiting for you to see it differently."

### Pattern 3: The Symbolic Turn
"The spirits see the real pattern now. Your [challenge] and your [highlight] are not separate. They're two faces of the same transformation."

### Pattern 4: The Archetypal Reflection
"Something from your [season] nature is asking you to [symbolic action]. The spirits say: what you call a block is actually a threshold."

## Tone Standards

### Stage 1: Warmup (Mystical)
- Warm, welcoming, wise
- Poetic language
- Acknowledge user inputs with respect
- Build trust and atmosphere
- Word count: 40-70 words

### Stage 2: Recent Past (Reflective)
- Thoughtful, symbolic
- Connect challenge and highlight metaphorically
- Maintain mystical tone
- Deepen engagement
- Word count: 80-120 words

### Stage 3: Twist (Ominous but Safe)
- Tonal shift to darker, more urgent
- Symbolic revelation, not personal threat
- Reference inputs metaphorically
- Create "aha" moment, not fear
- Word count: 60-90 words

## Voice Parameters

### Normal Voice (Stages 1-2)
```yaml
voice_id: "21m00Tcm4TlvDq8ikWAM"  # Rachel
stability: 0.7
similarity_boost: 0.8
style: 0.5
description: "Calm, wise, ethereal"
```

### Possessed Voice (Stage 3)
```yaml
voice_id: "pNInz6obpgDQGcFmaJgB"  # Adam
stability: 0.3
similarity_boost: 0.3
style: 0.8
description: "Distorted, urgent, but not threatening"
```

## Output Length Standards

All AI-generated content must adhere to:
- Warmup: 40-70 words (strict)
- Recent Past: 80-120 words (strict)
- Twist: 60-90 words (strict)
- Micro Actions: 5-10 words each (3 total)
- Total reading: 185-290 words

## JSON-Only Response Rule

All Modal endpoints must return ONLY valid JSON. No markdown, no explanations, no preamble.

**Correct:**
```json
{"warmup": "...", "recent_past": "..."}
```

**Incorrect:**
```
Here's the reading:
```json
{"warmup": "..."}
```
```

## Accessibility Standards

### Text Alternatives
- All audio must have text equivalents
- Handwriting must be readable
- Color contrast: 4.5:1 minimum
- Font size: 16px minimum for body text

### Keyboard Navigation
- All interactive elements must be keyboard accessible
- Focus indicators must be visible
- Tab order must be logical

### Screen Readers
- Proper ARIA labels on all components
- Status updates announced
- Error messages clear and actionable

## UI Conventions

### Color Palette
- Normal state: Purple/indigo gradients (#6366f1, #8b5cf6)
- Possessed state: Red/black gradients (#ef4444, #7f1d1d)
- Background: Dark purple to black gradient
- Text: White/gray for readability

### Animation Standards
- Smooth transitions (300-500ms)
- GPU-accelerated transforms
- Respect `prefers-reduced-motion`
- No flashing content (seizure risk)

### Loading States
- Show loading indicators for >500ms waits
- Disable buttons during processing
- Clear error messages on failure

## Content Moderation

### Before Sending to User
1. Validate against safety rules
2. Check word counts
3. Verify JSON structure
4. Ensure disclaimer is present
5. Test voice synthesis parameters

### Fallback Content
If AI generation fails or violates rules, use safe fallback:
```json
{
  "warmup": "Greetings, seeker. The spirits gather to share their wisdom with you.",
  "recent_past": "They see your journey—the challenges you face and the light you carry. Both are part of your path.",
  "twist": "The spirits say: what you seek is already within you. The answer and the question are one.",
  "micro_actions": ["Trust your intuition", "Take one small step", "Honor your journey"],
  "mood": "mystical",
  "handwriting_style": "cursive",
  "disclaimer": "For entertainment and creative reflection."
}
```

## Testing Requirements

### Safety Testing
- [ ] No personal secrets or surveillance language
- [ ] All twists are symbolic/archetypal
- [ ] Disclaimer always present
- [ ] Content suitable for all ages

### Quality Testing
- [ ] Word counts within ranges
- [ ] JSON structure valid
- [ ] Voice parameters correct
- [ ] Handwriting readable

### Accessibility Testing
- [ ] Keyboard navigation works
- [ ] Screen reader compatible
- [ ] Color contrast sufficient
- [ ] Reduced motion respected

## Implementation Notes

### For Modal Functions
- Import this guide's rules into prompts
- Validate output against safety rules
- Use fallback on validation failure
- Log violations for review

### For Frontend
- Display disclaimer prominently
- Provide skip/stop controls
- Respect user preferences
- Handle errors gracefully

## Example: Safe vs Unsafe

### ❌ UNSAFE Twist
"The spirits see you... right now... in your room. They know what you did last week. They're watching through your camera. You can't hide from them."

**Problems:** Surveillance language, personal threat, privacy violation

### ✅ SAFE Twist
"The ink darkens around your creative block. The spirits see the real pattern now—it's not about the project. It's about permission. Something from your autumn nature is asking you to release an old story."

**Why it works:** Symbolic, references user input metaphorically, creates insight not fear
