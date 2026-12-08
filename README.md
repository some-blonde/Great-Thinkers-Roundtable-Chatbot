# Great Thinkers Roundtable

A small local web app where you invite 3 great thinkers to a roundtable, ask a question, and they answer one after another. Each thinker hears what the others said, so they can agree, push back and build on each other.

27 thinkers are included: Adam Smith, Marcus Aurelius, Gandhi, Erasmus, Montaigne, Mary Wollstonecraft, Frederick Douglass, Eleanor Roosevelt, Viktor Frankl, Maya Angelou, Martin Luther King Jr., Confucius, Lao Tzu, the Buddha, Rumi, Socrates, Aristotle, Seneca, Epictetus, John Stuart Mill, Friedrich Nietzsche, Benjamin Franklin, Thomas Jefferson, Abraham Lincoln, Warren Buffett, Ross Perot and Ed Mylett. Hover over any name to see a short bio.

Answers are written by Claude (`claude-opus-5-5`) imagining how each thinker would respond. They are not real quotes.

## One-time setup

1. **Sign in to the Claude API** (this is a Claude Console account, separate from your claude.ai subscription, and usage is billed there):
   - Easiest: install the `ant` CLI and run `ant auth login` (opens your browser, no key to copy), or
   - Create an API key at platform.claude.com and run `export ANTHROPIC_API_KEY=your-key` in the terminal before starting the app.
2. **Install the library** (already done in this folder):
   ```bash
   python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
   ```

## Run it

```bash
cd ~/Documents/Claude/Claude/Projects/"Great Thinkers"
.venv/bin/python app.py
```

Then open http://localhost:8765. Press Ctrl+C in the terminal to stop.

## Put it online (Render, free)

Anyone with the link can use the site. You can add a password if you want (see below). Every question is billed to your Claude API account, so do step 1 first.

1. **Set a spending limit** in your Claude Console account (platform.claude.com → Billing / Limits). Without a password this is your only protection against a big bill.
2. **Put the project on GitHub** with GitHub Desktop: File → Add Local Repository → pick this folder → create the repository → Publish. Untick "Keep this code private" if you want visitors to be able to download it. The `.gitignore` already keeps out `.venv/` and `.env`.
3. **Create the site on Render.** Sign up free at render.com with your GitHub account, then choose **New → Blueprint** and pick this repo. Render reads `render.yaml` and asks for three values:
   - `ANTHROPIC_API_KEY`: your API key from platform.claude.com
   - `SITE_PASSWORD`: optional. Leave it empty for an open site, or set one to require a password.
   - `REPO_URL`: your GitHub repo link (like `https://github.com/your-name/great-thinkers`). If your Claude credits run out, visitors see a notice telling them to check back later, with this link so they can download the app. Leave it empty to hide the link.
4. **Share the link** Render gives you (something like `https://great-thinkers-xxxx.onrender.com`) (and the password, if you set one).

Good to know:
- On the free plan the site goes to sleep after about 15 quiet minutes. The next visitor waits 30–60 seconds for it to wake up.
- **Add, change or remove the password:** Render → your service → Environment → set, edit or delete `SITE_PASSWORD` → save. It restarts on its own. No code change needed.
- **Take it offline:** Render → your service → Settings → Suspend (or Delete).
- **Update the site:** push changes to GitHub; Render redeploys automatically.
- Very long conversations are cut off, so the page asks people to start a new one. This keeps costs predictable.
- Running it on your own computer works exactly as before, with no password.

## How to use

- Click names to fill the 3 seats (they start empty). They answer in the order you picked them.
- Type a question and press Enter. After the thinkers answer, choose **Continue the conversation** to ask a follow-up (they remember everything said so far), or **Start a new table** to clear the conversation and pick new guests.
- Swap guests between questions to bring in a new voice.

## Change things

- **Add or edit a thinker:** `thinkers.py`. Copy an entry and change the name, era and "voice."
- **Change answer length or style:** the guidelines in `system_prompt()` in `app.py`.
- **Cost:** each question makes 3 calls at low effort. A typical question costs a few cents.

## Notes

- If a request is declined by a safety check, the app automatically retries it on a fallback model (`fallbacks="default"`).
- Your conversations aren't saved anywhere. Refreshing the page clears them.
- Moving to GitHub: `.gitignore` already leaves out `.venv/` and `.env`. Never commit an API key.
