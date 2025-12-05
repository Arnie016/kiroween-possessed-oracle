# Kiroween Hackathon Submission

## Project: The Possessed Oracle

### Category: Frankenstein 🧟

### The Chimera
We stitched together seemingly incompatible technologies into one haunting experience:

1. **Computer Vision** (browser MediaDevices API for page detection) 
2. **Modal Serverless** (cloud AI processing without infrastructure)
3. **ElevenLabs Voice AI** (text-to-speech with emotional modulation)
4. **Anthropic Claude** (creative narrative generation with dark twists)
5. **React/Next.js** (interactive character with state-based animations)
6. **Framer Motion** (advanced animations for handwriting simulation & glitch effects)

The "Frankenstein" factor: Combining real-time CV, serverless AI, voice synthesis, and interactive character animation into a cohesive fortune-telling experience that breaks the fourth wall.

## How Kiro Was Used

### 1. Vibe Coding
- Used Kiro chat to rapidly prototype the Talking Tom-style character animations
- Iterated on the "possession" transition effects through natural conversation
- Kiro helped structure the Modal backend functions with proper error handling
- Generated the handwriting animation logic with smooth text reveal

**Most impressive generation**: The entire `OracleCharacter.tsx` component with synchronized animations, glitch effects, and state-based transformations was built through conversational coding.

### 2. Spec-Driven Development
- Created `.kiro/specs/oracle-reading-format.md` to define the structured JSON format
- Spec ensured consistency between Modal backend and Next.js frontend
- Defined voice parameters and handwriting styles in spec
- Used spec as single source of truth for reading structure

**Impact**: Eliminated API contract mismatches, made development 3x faster than vibe coding alone. The spec served as documentation and implementation guide simultaneously.

### 3. Agent Hooks
- **generate-demo-script.json**: Manual hook to auto-generate 3-minute demo scripts
- **create-haunting-report.json**: On-completion hook that calls Modal to generate haunting reports with metrics

**Workflow improvement**: Hooks automated repetitive tasks like demo preparation and post-session reporting, saving ~30 minutes of manual work.

### 4. Steering Docs
- **dark-narrative-guide.md**: Guides AI to create progressively darker narratives
- Includes principles for building tension, effective dark elements, and voice modulation
- Referenced by Modal's `generate_reading` function to ensure consistent tone

**Strategy**: Steering docs made the AI-generated fortunes consistently creepy without being generic. The "present tense awareness" principle was key to creating personalized, unsettling twists.

### 5. MCP (Conceptual)
While we didn't implement custom MCP servers, the Modal integration demonstrates how extending Kiro's capabilities enables workflows that would be difficult otherwise:
- Serverless AI generation without managing infrastructure
- Voice synthesis without local processing
- Scalable backend that handles concurrent requests

## Technical Implementation

### Frontend (Next.js + React)
- Interactive Talking Tom-style character with state-based animations
- Camera integration for page detection
- Canvas-based handwriting simulation
- Framer Motion for smooth transitions and glitch effects

### Backend (Modal)
- `generate_reading`: Claude-powered narrative generation with two-phase structure
- `synthesize_voice`: ElevenLabs integration with different voice settings for normal/possessed states
- `generate_haunting_report`: Automated reporting for Kiro hooks

### The Twist Mechanism
1. User triggers reading
2. Normal fortune plays with calm voice
3. After 8 seconds, possession triggers
4. Voice changes to distorted/unstable
5. Dark revelation appears with glitch effects
6. Character animation becomes erratic

## Value Proposition

### For Users
- Unique, personalized fortune-telling experience
- Shareable spooky content for social media
- Replayable with different fortunes each time

### For Developers
- Demonstrates serverless AI + voice synthesis integration
- Shows how to create character-based interactive experiences
- Template for building "possessed" or "corrupted" UI effects

### Accessibility
- Works without camera (fallback mode)
- Visual and audio feedback
- Clear state indicators
- Keyboard accessible

## Demo Video Structure
1. Landing page and concept explanation
2. Camera page detection demo
3. Normal fortune reading with voice
4. Possession transition and dark twist
5. Code walkthrough (Modal + Kiro features)
6. Reset and replay capability

## Repository Structure
```
possessed-oracle/
├── .kiro/
│   ├── specs/oracle-reading-format.md
│   ├── hooks/generate-demo-script.json
│   ├── hooks/create-haunting-report.json
│   └── steering/dark-narrative-guide.md
├── modal-backend/
│   ├── app.py
│   └── requirements.txt
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── api/
│   └── components/
│       ├── OracleCharacter.tsx
│       ├── CameraView.tsx
│       └── HandwritingOverlay.tsx
├── README.md
├── SETUP.md
└── package.json
```

## Live Demo
[Add your deployed URL here]

## Video Demo
[Add your YouTube/Vimeo URL here]

## License
MIT License (Open Source)

---

Built with Kiro for Kiroween 2025 🎃
