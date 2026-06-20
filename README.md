# 🧁 Sylvia's Cupcakes — Live Pitch Demo

A branded, fully working demo built to show Sylvia's Cupcakes what an
ordering system could look like for her business — same engine as
Cakexplode, restyled and reworded for her brand.

This uses **localStorage** (not Firebase) so it deploys in 2 minutes
with zero setup — perfect for a pitch. If she says yes, swap in
Firebase later exactly like we did for Cakexplode.

---

## 🚀 Deploy to Vercel (same steps as before)

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "Sylvia's Cupcakes demo"
git remote add origin https://github.com/YOUR_USERNAME/sylvias-cupcakes-demo.git
git push -u origin main
```

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. Import the `sylvias-cupcakes-demo` repo
3. No environment variables needed — click **Deploy**
4. Done! You'll get a link like:
   `https://sylvias-cupcakes-demo.vercel.app`

That's the link to send her.

---

## What's different from Cakexplode

- **No Firebase** — orders save to the browser's localStorage only,
  good enough for demo purposes (each visitor sees their own test orders)
- **Demo banner** at the top tells her this is a preview built specifically
  for her, not a finished product she's committing to
- **Pink/cream color theme** instead of orange, matching cupcake branding
- Product list pre-filled with cupcake-style items as placeholders —
  easy to edit in `src/lib/constants.js`

## If she says yes

Convert it to the real thing in under an hour:
1. Add Firebase (same steps as the Cakexplode README)
2. Add the admin dashboard + product manager (same code, just re-skinned)
3. Swap in her real payment details
4. Remove the demo banner

---

Built to win the pitch 🧁
