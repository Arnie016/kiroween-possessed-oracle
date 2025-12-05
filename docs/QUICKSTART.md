# 🎃 Quick Start - Get Running in 15 Minutes!

## Prerequisites
- Node.js 18+ installed
- Python 3.8+ installed
- ElevenLabs API key (free tier works!)
- Anthropic API key (free tier works!)

## Step-by-Step

### 1. Install Frontend (2 min)
```bash
cd possessed-oracle
npm install
```

### 2. Setup Modal Backend (5 min)
```bash
# Install Modal
pip install modal

# Login to Modal
modal token new

# Create API key secrets
modal secret create elevenlabs-secret ELEVENLABS_API_KEY=sk_your_elevenlabs_key
modal secret create anthropic-secret ANTHROPIC_API_KEY=sk-ant-your_anthropic_key

# Deploy to Modal
cd modal-backend
modal deploy app.py
```

**Copy the URL Modal gives you!** It looks like:
`https://your-username--possessed-oracle-app.modal.run`

### 3. Configure Frontend (1 min)
```bash
# Create env file
cp .env.example .env.local

# Edit .env.local and paste your Modal URL
echo "MODAL_FUNCTION_URL=https://your-username--possessed-oracle-app.modal.run" > .env.local
```

### 4. Run It! (1 min)
```bash
npm run dev
```

Open http://localhost:3000 and click "Begin Reading"! 🎃

## Get Your API Keys

### ElevenLabs (Voice)
1. Go to https://elevenlabs.io
2. Sign up (free tier: 10k characters/month)
3. Go to Profile → API Keys
4. Copy your key

### Anthropic (AI)
1. Go to https://console.anthropic.com
2. Sign up (free tier: $5 credit)
3. Go to API Keys
4. Create new key and copy it

## Testing

Test Modal functions work:
```bash
cd modal-backend
modal run app.py
```

You should see a test reading generated!

## Troubleshooting

**Modal deploy fails?**
- Make sure you ran `modal token new` first
- Check secrets exist: `modal secret list`

**Voice not playing?**
- Check browser console for errors
- Verify ElevenLabs key is correct
- Try a different browser

**Camera not working?**
- Grant camera permissions in browser
- Use HTTPS or localhost
- App works without camera anyway!

## Next Steps

1. Test the app locally
2. Deploy frontend to Vercel: `vercel`
3. Record your 3-minute demo video
4. Submit to Kiroween!

## Demo Video Tips

Record your screen + webcam showing:
1. The landing page (10 sec)
2. Click "Begin Reading" (5 sec)
3. Normal fortune with voice (30 sec)
4. Possession transition (20 sec)
5. Show the code/Modal backend (60 sec)
6. Show Kiro features (.kiro folder) (45 sec)
7. Wrap up (10 sec)

Total: ~3 minutes!

Good luck! 🎃👻
