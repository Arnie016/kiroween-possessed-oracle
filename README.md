# 👁️ The Possessed Oracle

> *"The writing on the wall appears... but the spirits have a sense of humor (and attitude)"*

An AI-powered fortune teller that literally writes your fate before your eyes - then gets possessed and reveals the dark truth. Built for **Kiroween Hackathon 2025** 🎃

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Kiroween 2025](https://img.shields.io/badge/Kiroween-2025-purple)](https://kiroween.devpost.com)
[![Category: Frankenstein](https://img.shields.io/badge/Category-Frankenstein-green)](https://kiroween.devpost.com)

## 🔮 What Is This?

Like the biblical omen, mysterious handwriting appears before you - but this time it's AI-powered, voice-narrated, and the oracle delivering it has *opinions*.

**The Experience:**
1. 📸 Summon the oracle through your camera
2. 🕯️ A sarcastic wizard appears, channeling the spirits
3. ✍️ **The writing materializes on the wall** - your fortune appears in real-time handwriting
4. 🗣️ The oracle speaks your fate with AI voice
5. 👻 Mid-reading, the oracle gets **possessed** - handwriting becomes erratic
6. 🔮 The writing reveals a dark twist you didn't see coming
7. 😤 The oracle? He's just tired of being possessed every shift

## ✨ Features

- **Writing on the Wall**: Watch your fortune materialize in real-time handwriting
- **Sarcastic Oracle**: A Talking Tom-style wizard with attitude and random quips
- **Voice Narration**: AI-generated voice that changes when possessed
- **Possession Mechanic**: Smooth transition from calm to chaotic
- **Interactive Character**: Tap the oracle (but not too much, he gets annoyed)
- **Camera Integration**: Uses your webcam for immersive experience
- **Shareable Fortunes**: Download or copy your reading

## 🧟 The Frankenstein Factor

We stitched together 6 incompatible technologies:

1. **Computer Vision** - Browser MediaDevices API for camera/page detection
2. **Modal Serverless** - Cloud AI processing without infrastructure
3. **ElevenLabs Voice AI** - Emotional text-to-speech with voice modulation
4. **Anthropic Claude** - Creative narrative generation with dark twists
5. **Framer Motion** - Advanced animations for handwriting simulation & glitch effects
6. **React/TypeScript** - Interactive character with state-based transformations

These don't naturally integrate - CV runs in browser, AI runs serverless, voice synthesis requires API orchestration, and real-time character animation needs complex state management. We "stitched" them into one living, breathing (and very sarcastic) oracle experience.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Modal account (for backend)
- API keys: Anthropic Claude, ElevenLabs

### Installation

```bash
# Clone the repo
git clone https://github.com/Arnie016/kiroween-possessed-oracle.git
cd kiroween-possessed-oracle

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Add your API keys to .env.local

# Deploy Modal backend
cd modal-backend
modal deploy app.py

# Run the app
npm run dev
```

Visit `http://localhost:3000` and prepare to be judged by a sarcastic oracle.

## 📁 Project Structure

```
possessed-oracle/
├── .kiro/                    # Kiro AI features (REQUIRED for hackathon!)
│   ├── specs/               # API contract definitions
│   ├── hooks/               # Automated workflows
│   └── steering/            # AI narrative guidelines
├── src/
│   ├── app/                 # Next.js pages & API routes
│   └── components/          # React components
│       ├── OracleCharacter.tsx    # Sarcastic wizard with animations
│       ├── HandwritingOverlay.tsx # "Writing on the wall" effect
│       ├── CameraView.tsx         # Webcam integration
│       └── ...
├── modal-backend/           # Serverless AI backend
│   └── app.py              # Modal functions (Claude + ElevenLabs)
├── docs/                    # Documentation
└── README.md
```

## 🎯 How Kiro Was Used

### Vibe Coding
Used Kiro chat to rapidly prototype the Talking Tom-style character animations and possession effects. The entire `OracleCharacter.tsx` component with synchronized animations, glitch effects, and state-based transformations was built through conversational coding.

### Spec-Driven Development
Created `.kiro/specs/oracle-reading-format.md` to define the structured JSON format for readings. This eliminated API contract mismatches and made development 3x faster. The spec served as both documentation and implementation guide.

### Agent Hooks
- `generate-demo-script.json`: Auto-generate demo scripts
- `create-haunting-report.json`: Generate post-session reports with metrics

### Steering Docs
`.kiro/steering/dark-narrative-guide.md` guides AI to create progressively darker narratives with principles for building tension, effective dark elements, and voice modulation.

## 🎬 Demo

[🎥 Watch the 3-minute demo video](#) *(Coming soon)*

[🔗 Try the live app](#) *(Coming soon)*

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Framer Motion, Tailwind CSS
- **Backend**: Modal (serverless Python)
- **AI**: Anthropic Claude (narrative), ElevenLabs (voice)
- **Computer Vision**: Browser MediaDevices API
- **Animation**: Framer Motion for handwriting simulation & character effects

## 📖 Documentation

- [Setup Guide](docs/SETUP.md) - Detailed installation instructions
- [Architecture](docs/ARCHITECTURE.md) - System design and flow
- [Troubleshooting](docs/TROUBLESHOOTING.md) - Common issues and fixes
- [Quick Start](docs/QUICKSTART.md) - Get running in 5 minutes

## 🎃 Hackathon Submission

**Category**: Frankenstein 🧟

**Why Frankenstein?** We stitched together 6 incompatible technologies (CV, serverless AI, voice synthesis, character animation, canvas manipulation) into one cohesive, possessed experience.

**Kiro Features Used**:
- ✅ Vibe Coding (rapid prototyping)
- ✅ Spec-Driven Development (API contracts)
- ✅ Agent Hooks (automation)
- ✅ Steering Docs (AI guidance)

See [SUBMISSION.md](SUBMISSION.md) for full hackathon details.

## 🤝 Contributing

This is a hackathon project, but feel free to fork and experiment! The oracle welcomes your dark contributions.

## 📜 License

MIT License - See [LICENSE](LICENSE) for details

## 🙏 Acknowledgments

- Built with [Kiro AI](https://kiro.ai) for Kiroween 2025
- Powered by [Modal](https://modal.com), [Anthropic](https://anthropic.com), and [ElevenLabs](https://elevenlabs.io)
- Inspired by biblical omens and sarcastic wizards everywhere

---

**⚠️ Warning**: The oracle is grumpy. Tap at your own risk.

*"The spirits write on the wall... and they're not always friendly."* 👻
