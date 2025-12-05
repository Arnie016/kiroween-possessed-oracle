# Setup Guide for The Possessed Oracle

## Quick Start (4-hour hackathon edition!)

### 1. Install Dependencies
```bash
cd possessed-oracle
npm install
```

### 2. Setup Modal
```bash
# Install Modal
pip install modal

# Authenticate
modal token new

# Create secrets for API keys
modal secret create elevenlabs-secret ELEVENLABS_API_KEY=your_elevenlabs_key
modal secret create anthropic-secret ANTHROPIC_API_KEY=your_anthropic_key

# Deploy Modal functions
cd modal-backend
modal deploy app.py
```

After deployment, Modal will give you a URL like:
`https://your-username--possessed-oracle-app.modal.run`

### 3. Configure Environment
```bash
# Copy example env file
cp .env.example .env.local

# Edit .env.local and add your Modal URL
MODAL_FUNCTION_URL=https://your-username--possessed-oracle-app.modal.run
```

### 4. Run Development Server
```bash
npm run dev
```

Open http://localhost:3000

## API Keys Needed

### ElevenLabs (Voice Synthesis)
1. Sign up at https://elevenlabs.io
2. Get API key from settings
3. Add to Modal secret: `modal secret create elevenlabs-secret ELEVENLABS_API_KEY=your_key`

### Anthropic (AI Narrative)
1. Sign up at https://console.anthropic.com
2. Get API key
3. Add to Modal secret: `modal secret create anthropic-secret ANTHROPIC_API_KEY=your_key`

## Testing Modal Functions

```bash
cd modal-backend
modal run app.py
```

This will test both the reading generation and voice synthesis.

## Deployment

### Deploy Modal (Backend)
```bash
cd modal-backend
modal deploy app.py
```

### Deploy Next.js (Frontend)
Deploy to Vercel:
```bash
npm install -g vercel
vercel
```

Add environment variable in Vercel dashboard:
- `MODAL_FUNCTION_URL`: Your Modal app URL

## Troubleshooting

### Camera not working
- Grant browser camera permissions
- Use HTTPS (required for camera access)
- App works without camera (just click "Begin Reading")

### Voice not playing
- Check browser audio permissions
- Verify ElevenLabs API key in Modal secrets
- Check browser console for errors

### Modal functions failing
- Verify secrets are created: `modal secret list`
- Check Modal logs: `modal app logs possessed-oracle-app`
- Test locally: `modal run app.py`

## Kiro Features Showcase

### Specs
- `.kiro/specs/oracle-reading-format.md` - Structured JSON format for readings

### Hooks
- `.kiro/hooks/generate-demo-script.json` - Auto-generate demo scripts
- `.kiro/hooks/create-haunting-report.json` - Generate reports after readings

### Steering
- `.kiro/steering/dark-narrative-guide.md` - Guide AI to create darker narratives

## Demo Video Tips

1. **Setup shot** (0:00-0:20): Show the landing page, explain the concept
2. **Camera demo** (0:20-0:40): Show camera detecting blank page
3. **Normal reading** (0:40-1:20): Let oracle speak pleasant fortune
4. **The twist** (1:20-2:00): Show possession effect and dark revelation
5. **Tech showcase** (2:00-2:40): Show Modal backend, Kiro features
6. **Wrap up** (2:40-3:00): Reset and show it's replayable

Record in 1080p, use screen recording + camera overlay!
