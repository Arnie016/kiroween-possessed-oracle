# Architecture Overview

## System Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│  │   Camera     │    │   Oracle     │    │ Handwriting  │      │
│  │   View       │───▶│  Character   │───▶│   Overlay    │      │
│  │ (CV detect)  │    │ (Animation)  │    │  (Canvas)    │      │
│  └──────────────┘    └──────────────┘    └──────────────┘      │
│         │                    │                    │              │
│         └────────────────────┼────────────────────┘              │
│                              │                                   │
│                    ┌─────────▼─────────┐                        │
│                    │   page.tsx        │                        │
│                    │  (State Manager)  │                        │
│                    └─────────┬─────────┘                        │
│                              │                                   │
└──────────────────────────────┼───────────────────────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │   Next.js API       │
                    │   Routes            │
                    └──────────┬──────────┘
                               │
                    ┌──────────▼──────────┐
                    │   MODAL BACKEND     │
                    │   (Serverless)      │
                    ├─────────────────────┤
                    │                     │
                    │  generate_reading   │◀─── Anthropic Claude
                    │         │           │
                    │         ▼           │
                    │  synthesize_voice   │◀─── ElevenLabs API
                    │         │           │
                    │         ▼           │
                    │ generate_haunting   │
                    │      _report        │
                    │                     │
                    └─────────────────────┘
```

## Data Flow

### Phase 1: Normal Reading
```
1. User clicks "Begin Reading"
   ↓
2. Camera detects page (or simulates)
   ↓
3. Frontend calls /api/generate-reading
   ↓
4. Next.js API → Modal generate_reading()
   ↓
5. Modal calls Anthropic Claude
   ↓
6. Returns { normal_text, twist_text, style }
   ↓
7. Frontend calls /api/synthesize-voice (normal)
   ↓
8. Modal calls ElevenLabs (calm voice)
   ↓
9. Returns audio bytes
   ↓
10. Frontend plays audio + animates handwriting
```

### Phase 2: Possession
```
1. After 8 seconds, trigger possession
   ↓
2. Frontend calls /api/synthesize-voice (possessed)
   ↓
3. Modal calls ElevenLabs (distorted voice)
   ↓
4. Returns audio bytes
   ↓
5. Frontend plays audio + glitch effects
   ↓
6. Character animation becomes erratic
   ↓
7. Handwriting shows twist_text with ink splatters
```

## Component Hierarchy

```
App (page.tsx)
├── OracleCharacter
│   ├── Main circle (animated)
│   ├── Eyes (with pupils)
│   ├── Mouth (animated)
│   ├── Mystical aura (normal)
│   └── Glitch effects (possessed)
│
├── CameraView
│   ├── Video stream
│   ├── Scanning overlay
│   └── Instructions
│
└── HandwritingOverlay
    ├── Paper background
    ├── Animated text
    ├── Cursor blink
    └── Ink splatters (possessed)
```

## State Machine

```
┌──────┐
│ idle │
└───┬──┘
    │ click "Begin Reading"
    ▼
┌───────────┐
│ detecting │
└─────┬─────┘
      │ page detected (2s)
      ▼
┌─────────┐
│ reading │◀─── normal voice plays
└────┬────┘     handwriting animates
     │ after 8s
     ▼
┌───────────┐
│ possessed │◀─── distorted voice plays
└─────┬─────┘     glitch effects active
      │ after 10s
      ▼
┌──────────┐
│ complete │
└─────┬────┘
      │ click "Dare Again?"
      ▼
   (back to idle)
```

## Technology Stack Layers

```
┌─────────────────────────────────────────┐
│         PRESENTATION LAYER              │
│  React + Next.js + Framer Motion        │
│  Tailwind CSS + Canvas API              │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│         APPLICATION LAYER               │
│  Next.js API Routes                     │
│  State Management (useState)            │
│  Audio Playback (HTMLAudioElement)      │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│         SERVERLESS LAYER                │
│  Modal Functions (Python)               │
│  - generate_reading                     │
│  - synthesize_voice                     │
│  - generate_haunting_report             │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│         EXTERNAL SERVICES               │
│  Anthropic Claude (AI narratives)       │
│  ElevenLabs (Voice synthesis)           │
└─────────────────────────────────────────┘
```

## Kiro Integration Points

```
Development Phase:
┌──────────────┐
│ Vibe Coding  │──▶ Rapid prototyping of components
└──────────────┘    Character animations, UI effects

┌──────────────┐
│    Specs     │──▶ API contract definition
└──────────────┘    oracle-reading-format.md

┌──────────────┐
│   Steering   │──▶ AI behavior guidance
└──────────────┘    dark-narrative-guide.md

Runtime Phase:
┌──────────────┐
│    Hooks     │──▶ Automated workflows
└──────────────┘    Demo scripts, haunting reports
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────┐
│              VERCEL (Frontend)                  │
│  ┌───────────────────────────────────────────┐ │
│  │  Next.js App                              │ │
│  │  - Static pages                           │ │
│  │  - API routes (proxy to Modal)            │ │
│  │  - Edge functions                         │ │
│  └───────────────────────────────────────────┘ │
└────────────────────┬────────────────────────────┘
                     │ HTTPS
┌────────────────────▼────────────────────────────┐
│              MODAL (Backend)                    │
│  ┌───────────────────────────────────────────┐ │
│  │  Serverless Functions                     │ │
│  │  - Auto-scaling                           │ │
│  │  - Cold start optimization                │ │
│  │  - Secret management                      │ │
│  └───────────────────────────────────────────┘ │
└────────────────────┬────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
┌───────▼────────┐      ┌────────▼────────┐
│   Anthropic    │      │   ElevenLabs    │
│     Claude     │      │   Voice API     │
└────────────────┘      └─────────────────┘
```

## Performance Considerations

### Frontend
- Lazy load components
- Optimize animations (GPU acceleration)
- Debounce camera processing
- Preload audio for smooth playback

### Backend (Modal)
- Cold start: ~2-3 seconds
- Warm requests: <500ms
- Concurrent requests: Auto-scaled
- API rate limits: Handled with retries

### Voice Synthesis
- ElevenLabs latency: ~2-3 seconds
- Audio streaming: Not implemented (future enhancement)
- Caching: Could cache common phrases

## Security

### API Keys
- Stored in Modal secrets (encrypted)
- Never exposed to frontend
- Rotatable without code changes

### CORS
- Next.js API routes act as proxy
- Modal endpoints not directly accessible
- Origin validation on API routes

### Camera Access
- User permission required
- Works without camera (fallback)
- No video recording/storage
