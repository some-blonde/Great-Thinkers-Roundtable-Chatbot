# Project Context

Great Thinkers Roundtable: a small local web app where I pick 3 great thinkers (Adam Smith, Marcus Aurelius, Gandhi and others) and they discuss my question together. Built with Python and the Claude API. I may move it to a GitHub repo later.

# About me

I prefer clear, jargon-free explanations. I'm not a full-time developer.

# Rules

- Ask clarifying questions before starting a complex change
- Show your plan before making big changes
- Keep explanations short, bullet points over paragraphs
- Never commit API keys or the `.venv/` folder

# Project Structure

- `app.py`: the local web server and the prompt each thinker receives
- `thinkers.py`: the list of thinkers and how each one speaks
- `static/index.html`: the chat page
- `static/portraits.js`: the pencil-sketch portraits
- `README.md`: setup and how to run it (`.venv/bin/python app.py`, then http://localhost:8765)
