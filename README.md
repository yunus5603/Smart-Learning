# SmartLearn

A personalized learning platform. Learners choose their interests and learning style, then study with quizzes and spaced-repetition flashcards while earning XP and achievements.

## Features

- **Personalized recommendations:** content is ranked by a weighted score of interest match, preferred format, difficulty, likelihood of completion and theme
- **Spaced-repetition flashcards:** a 7-box Leitner system schedules reviews from daily up to every 4 months, based on how confident the learner was
- **Quizzes** with saved history and stats
- **Gamification:** XP, levels and achievements, plus light and dark themes
- **Accounts:** JWT login with refresh tokens, and a one-click demo login

## Architecture

| Layer | Tech |
|---|---|
| Frontend | Vanilla JavaScript, HTML, CSS (separate modules for quizzes, flashcards, recommendations and themes) |
| Backend | FastAPI, SQLAlchemy, Pydantic, JWT auth (python-jose, passlib) |
| Database | SQLite by default; PostgreSQL supported |

## In progress

An AI layer using Llama 3.3 70B on Groq, with prompts for generating learning paths, prerequisite maps, articles, quizzes, flashcards and next-topic suggestions. The client and prompts are written but not yet exposed through the API.

## Run it

**Backend** (full steps in [backend/README.md](backend/README.md)):

```bash
cd backend
pip install -r requirements.txt
# create backend/.env with SECRET_KEY=<random string> (and GROQ_API_KEY for the AI layer)
python run.py
```

The API runs at `http://localhost:8000`, with interactive docs at `/docs`.

**Frontend:** open `index.html` in a browser. It talks to the API at `http://localhost:8000/api/v1`.
