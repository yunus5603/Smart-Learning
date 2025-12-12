# Smart Learning Backend - FastAPI

## Setup Instructions

### 1. Create Virtual Environment

```bash
cd backend
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure Environment

```bash
# Copy the example env file
copy .env.example .env

# Edit .env and set your SECRET_KEY
# Generate a secure key with:
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

### 4. Run the Server

```bash
# Option 1: Using the run script
python run.py

# Option 2: Using uvicorn directly
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at:
- **API**: http://localhost:8000
- **Interactive Docs**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login user
- `POST /api/v1/auth/refresh` - Refresh access token
- `POST /api/v1/auth/demo-login` - Demo login (no credentials needed)

### Users
- `GET /api/v1/users/me` - Get current user info
- `PUT /api/v1/users/me` - Update user profile
- `GET /api/v1/users/me/stats` - Get user statistics
- `GET /api/v1/users/me/preferences` - Get user preferences
- `PUT /api/v1/users/me/preferences` - Update preferences

### Quizzes
- `POST /api/v1/quizzes/submit` - Submit quiz results
- `GET /api/v1/quizzes/history` - Get quiz history
- `GET /api/v1/quizzes/stats` - Get quiz statistics

### Flashcards
- `POST /api/v1/flashcards/review` - Record flashcard review
- `GET /api/v1/flashcards/deck/{deck_id}/progress` - Get deck progress
- `GET /api/v1/flashcards/deck/{deck_id}/due` - Get due cards
- `GET /api/v1/flashcards/deck/{deck_id}/stats` - Get deck statistics

## Security Features

✅ **JWT Authentication** - Secure token-based auth  
✅ **Password Hashing** - Bcrypt for password security  
✅ **CORS Configuration** - Controlled cross-origin access  
✅ **Token Refresh** - Long-lived refresh tokens  
✅ **Input Validation** - Pydantic schemas  
✅ **SQL Injection Protection** - SQLAlchemy ORM  

## Database

The backend uses SQLite by default for easy setup. To use PostgreSQL:

1. Install PostgreSQL
2. Create a database: `createdb smartlearn`
3. Update `.env`:
   ```
   DATABASE_URL=postgresql://user:password@localhost/smartlearn
   ```

## Testing the API

### Using the Interactive Docs

1. Go to http://localhost:8000/docs
2. Click "Authorize" button
3. Login or use demo login
4. Copy the access token
5. Paste in the authorization field
6. Test any endpoint!

### Using curl

```bash
# Demo login
curl -X POST http://localhost:8000/api/v1/auth/demo-login

# Get user info (replace TOKEN with your access token)
curl -H "Authorization: Bearer TOKEN" http://localhost:8000/api/v1/users/me
```

## Project Structure

```
backend/
├── app/
│   ├── api/
│   │   ├── endpoints/
│   │   │   ├── auth.py          # Authentication endpoints
│   │   │   ├── users.py         # User endpoints
│   │   │   ├── quizzes.py       # Quiz endpoints
│   │   │   └── flashcards.py    # Flashcard endpoints
│   │   └── deps.py              # Dependencies (auth)
│   ├── core/
│   │   ├── config.py            # Configuration
│   │   └── security.py          # Security utilities
│   ├── db/
│   │   └── database.py          # Database setup
│   ├── models/
│   │   └── models.py            # SQLAlchemy models
│   ├── schemas/
│   │   └── schemas.py           # Pydantic schemas
│   └── main.py                  # FastAPI app
├── .env.example                 # Environment template
├── requirements.txt             # Dependencies
└── run.py                       # Run script
```

## Development

### Adding New Endpoints

1. Create endpoint file in `app/api/endpoints/`
2. Add router to `app/main.py`
3. Create schemas in `app/schemas/schemas.py`
4. Add models if needed in `app/models/models.py`

### Database Migrations

For production, use Alembic for migrations:

```bash
# Initialize Alembic
alembic init alembic

# Create migration
alembic revision --autogenerate -m "description"

# Apply migration
alembic upgrade head
```

## Next Steps

- [ ] Add more endpoints (analytics, achievements, etc.)
- [ ] Implement rate limiting
- [ ] Add email verification
- [ ] Set up background tasks (Celery)
- [ ] Add caching (Redis)
- [ ] Implement WebSocket for real-time features
- [ ] Add comprehensive tests
- [ ] Deploy to production
