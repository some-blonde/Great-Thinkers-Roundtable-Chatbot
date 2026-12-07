# Great Thinkers Roundtable

A small local web app where you invite 3 great thinkers to a roundtable, ask a question, and they answer one after another. Each thinker hears what the others said, so they can agree, push back and build on each other.

19 thinkers are included: Adam Smith, Marcus Aurelius, Gandhi, Erasmus, Montaigne, Mary Wollstonecraft, Frederick Douglass, Eleanor Roosevelt, Viktor Frankl, Maya Angelou, Martin Luther King Jr., Confucius, Lao Tzu, the Buddha, Rumi, Socrates, Aristotle, Seneca and Epictetus.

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

## How to use

- Click names to fill the 3 seats (Smith, Aurelius and Gandhi are seated to start). They answer in the order you picked them.
- Type a question and press Enter. Ask follow-ups; the whole conversation is remembered until you click **New conversation**.
- Swap guests between questions to bring in a new voice.

## Change things

- **Add or edit a thinker:** `thinkers.py`. Copy an entry and change the name, era and "voice."
- **Change answer length or style:** the guidelines in `system_prompt()` in `app.py`.
- **Cost:** each question makes 3 calls at low effort. A typical question costs a few cents.

## Notes

- If a request is declined by a safety check, the app automatically retries it on a fallback model (`fallbacks="default"`).
- Your conversations aren't saved anywhere. Refreshing the page clears them.
- Moving to GitHub: `.gitignore` already leaves out `.venv/` and `.env`. Never commit an API key.
