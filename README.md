# ⚡ WebGen AI — Customer-Ready Website Builder

An AI-powered website builder where customers describe what they want and get a full website generated instantly.

---

## 📁 Project Structure

```
webgen/
├── server.js        ← Node.js backend (keeps your API key safe)
├── package.json     ← Dependencies
└── public/
    └── index.html   ← Frontend UI
```

---

## 🚀 Deploy in 10 Minutes (Free on Render)

### Step 1 — Get your Anthropic API Key
1. Go to https://console.anthropic.com
2. Click **API Keys** → **Create Key**
3. Copy the key (starts with `sk-ant-...`)

### Step 2 — Push to GitHub
1. Create a free account at https://github.com
2. Create a new repository called `webgen-ai`
3. Upload all files from this folder into it

### Step 3 — Deploy on Render (free hosting)
1. Go to https://render.com and sign up free
2. Click **New** → **Web Service**
3. Connect your GitHub repo
4. Fill in these settings:
   - **Name:** webgen-ai
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Click **Add Environment Variable:**
   - Key: `ANTHROPIC_API_KEY`
   - Value: (paste your key from Step 1)
6. Click **Create Web Service**
7. Wait ~2 minutes — your app is live! 🎉

Render gives you a URL like: `https://webgen-ai.onrender.com`

---

## 💻 Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Set your API key
export ANTHROPIC_API_KEY=sk-ant-your-key-here

# On Windows:
set ANTHROPIC_API_KEY=sk-ant-your-key-here

# 3. Start the server
npm start

# 4. Open browser
# Go to http://localhost:3000
```

---

## 💰 Cost & Monetization

| Item | Cost |
|------|------|
| Render hosting | Free (or $7/mo for always-on) |
| Per website generated | ~$0.01–$0.03 (Claude API) |
| Charge customers | $10–$29/mo or per-credit |

**Tip:** Add a credit system — sell 10 website generations for $5. Pure profit after API costs.

---

## 🔒 Security Notes

- Your API key is **only on the server** — customers never see it ✅
- The server validates all requests before calling Anthropic ✅
- Rate limiting can be added to `server.js` if needed

---

## 🛠 Customization

- Change the brand name in `public/index.html` (search for "WEBGEN")
- Modify the AI system prompt in `server.js` to change what gets generated
- Add a rate limiter: `npm install express-rate-limit`
