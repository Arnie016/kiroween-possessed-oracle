# Troubleshooting Guide

## Common Issues and Solutions

### 🚫 Modal Deployment Issues

#### Error: "modal: command not found"
**Solution:**
```bash
pip install modal
# or
pip3 install modal
```

#### Error: "Not authenticated"
**Solution:**
```bash
modal token new
# Follow the browser authentication flow
```

#### Error: "Secret not found: elevenlabs-secret"
**Solution:**
```bash
# Create the secrets
modal secret create elevenlabs-secret ELEVENLABS_API_KEY=your_key
modal secret create anthropic-secret ANTHROPIC_API_KEY=your_key

# Verify they exist
modal secret list
```

#### Error: "Function failed to deploy"
**Solution:**
```bash
# Check Python syntax
cd modal-backend
python -m py_compile app.py

# Try deploying with verbose output
modal deploy app.py --verbose
```

### 🎤 Voice Synthesis Issues

#### No audio plays
**Checklist:**
1. Check browser console for errors (F12)
2. Verify ElevenLabs API key is correct
3. Check browser audio permissions
4. Try a different browser (Chrome/Firefox recommended)
5. Check Modal logs: `modal app logs possessed-oracle-app`

**Test ElevenLabs directly:**
```bash
# In modal-backend/
modal run app.py
# Should generate test audio
```

#### Voice sounds wrong
**Solution:**
- Check voice IDs in `modal-backend/app.py`
- ElevenLabs voice IDs:
  - Rachel (calm): `21m00Tcm4TlvDq8ikWAM`
  - Adam (creepy): `pNInz6obpgDQGcFmaJgB`
- You can change these to any ElevenLabs voice ID

#### Audio cuts off
**Solution:**
- Increase timeout in `modal-backend/app.py`:
```python
@app.function(timeout=600)  # Increase from 300 to 600
```

### 📷 Camera Issues

#### Camera permission denied
**Solution:**
1. Check browser permissions (usually in address bar)
2. Use HTTPS or localhost (required for camera access)
3. Try a different browser
4. **Note**: App works without camera! Just click "Begin Reading"

#### Camera shows black screen
**Solution:**
```javascript
// In src/components/CameraView.tsx, try different constraints:
stream = await navigator.mediaDevices.getUserMedia({ 
  video: { 
    facingMode: 'user'  // Try 'user' instead of 'environment'
  } 
});
```

#### Camera not detected
**Solution:**
- The app has a fallback mode - it works without camera
- Click "Begin Reading" to skip camera detection

### 🎨 Frontend Issues

#### Error: "Module not found"
**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### Tailwind styles not working
**Solution:**
```bash
# Ensure Tailwind is installed
npm install -D tailwindcss postcss autoprefixer

# Regenerate config
npx tailwindcss init -p
```

#### Animations not smooth
**Solution:**
1. Check browser performance (close other tabs)
2. Reduce animation complexity in components
3. Enable GPU acceleration:
```css
.animated-element {
  transform: translateZ(0);
  will-change: transform;
}
```

### 🔗 API Connection Issues

#### Error: "Failed to fetch"
**Solution:**
1. Check `.env.local` has correct Modal URL
2. Verify Modal app is deployed: `modal app list`
3. Test Modal endpoint directly:
```bash
curl https://your-username--possessed-oracle-app.modal.run/generate_reading \
  -X POST \
  -H "Content-Type: application/json" \
  -d '{"time_of_day":"evening","name":"test"}'
```

#### CORS errors
**Solution:**
- Next.js API routes should handle CORS automatically
- If issues persist, add CORS headers in `src/app/api/*/route.ts`:
```typescript
return new NextResponse(data, {
  headers: {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST',
  },
});
```

#### Slow response times
**Solution:**
1. Modal cold starts take 2-3 seconds (first request)
2. Subsequent requests are faster (<500ms)
3. Keep Modal app warm with periodic pings
4. Consider upgrading Modal plan for faster cold starts

### 🐛 Development Issues

#### TypeScript errors
**Solution:**
```bash
# Check TypeScript config
npx tsc --noEmit

# Install missing types
npm install --save-dev @types/node @types/react
```

#### Hot reload not working
**Solution:**
```bash
# Restart dev server
# Press Ctrl+C, then:
npm run dev
```

#### Port 3000 already in use
**Solution:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### 📦 Deployment Issues

#### Vercel build fails
**Solution:**
1. Check build locally: `npm run build`
2. Verify all dependencies are in `package.json`
3. Add environment variables in Vercel dashboard
4. Check Vercel logs for specific errors

#### Environment variables not working
**Solution:**
1. In Vercel: Settings → Environment Variables
2. Add `MODAL_FUNCTION_URL`
3. Redeploy after adding variables
4. Verify with: `console.log(process.env.MODAL_FUNCTION_URL)`

#### Modal app not accessible
**Solution:**
```bash
# Check app status
modal app list

# Redeploy
cd modal-backend
modal deploy app.py

# Check logs
modal app logs possessed-oracle-app
```

### 🎃 Kiro-Specific Issues

#### .kiro folder not showing in repo
**Solution:**
1. Check `.gitignore` doesn't exclude `.kiro/`
2. Force add: `git add -f .kiro/`
3. Commit and push: `git commit -m "Add .kiro folder" && git push`

#### Hooks not triggering
**Solution:**
1. Verify JSON syntax in hook files
2. Check Kiro hook UI (Command Palette → "Open Kiro Hook UI")
3. Test manually first before automating

#### Specs not being followed
**Solution:**
1. Reference spec explicitly in prompts
2. Add spec content to steering docs
3. Use spec as validation schema in code

## Getting Help

### Check Logs

**Modal logs:**
```bash
modal app logs possessed-oracle-app --follow
```

**Browser console:**
- Press F12
- Check Console tab for errors
- Check Network tab for failed requests

**Next.js logs:**
- Check terminal where `npm run dev` is running
- Look for compilation errors

### Debug Mode

Enable verbose logging:

**Frontend** (`src/app/page.tsx`):
```typescript
console.log('Stage:', stage);
console.log('Reading:', reading);
console.log('Audio URL:', audioUrl);
```

**Backend** (`modal-backend/app.py`):
```python
print(f"Received context: {user_context}")
print(f"Generated reading: {reading_data}")
```

### Still Stuck?

1. **Check the docs**: Review SETUP.md and QUICKSTART.md
2. **Search issues**: Check GitHub issues for similar problems
3. **Ask for help**: 
   - Kiroween Discord
   - Devpost discussions
   - GitHub issues
4. **Simplify**: Try removing features one by one to isolate the problem

## Performance Optimization

### Slow Loading
- Lazy load components: `const Component = lazy(() => import('./Component'))`
- Optimize images: Use Next.js Image component
- Reduce bundle size: Check with `npm run build`

### High Memory Usage
- Limit animation complexity
- Clean up event listeners
- Stop camera stream when not needed:
```typescript
useEffect(() => {
  return () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
  };
}, []);
```

### API Rate Limits
- ElevenLabs free tier: 10k characters/month
- Anthropic free tier: $5 credit
- Cache responses when possible
- Implement retry logic with exponential backoff

## Testing Checklist

Before submitting, test:
- [ ] Fresh install works (`git clone` → `npm install` → `npm run dev`)
- [ ] Modal functions deploy successfully
- [ ] Voice synthesis works
- [ ] Camera works (or fallback works)
- [ ] Animations are smooth
- [ ] Possession transition works
- [ ] Reset button works
- [ ] Works on mobile
- [ ] Works in different browsers (Chrome, Firefox, Safari)
- [ ] .kiro folder is in repo

## Emergency Fixes

### 1 Hour Before Deadline

**Priority fixes only:**
1. Make sure app deploys and runs
2. Record demo video even if features are broken
3. Write submission even if code isn't perfect
4. Submit on time (can update repo after submission)

**Quick wins:**
- Remove broken features
- Use fallback data instead of API calls
- Simplify animations
- Focus on core functionality

Remember: A submitted project with bugs is better than a perfect project submitted late! 🎃
