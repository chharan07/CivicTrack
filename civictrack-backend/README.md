# CivicTrack Backend (FastAPI)

A starter REST API for the CivicTrack React frontend. It includes registration, JWT login, complaint submission/tracking, and admin complaint status updates.

## Requirements
- Python 3.10+
- pip
- SQLite for quick local testing (default), or PostgreSQL when Member 3 is ready

## Windows setup (PowerShell)
Run these commands from the `backend` folder:

```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

If PowerShell blocks activation, run this once in the current terminal:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

Open:
- API: http://127.0.0.1:8000
- Interactive API documentation: http://127.0.0.1:8000/docs

## PostgreSQL setup
After Member 3 creates the database, edit `.env`:
```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/civictrack
SECRET_KEY=replace-with-a-long-random-secret
ACCESS_TOKEN_EXPIRE_MINUTES=60
FRONTEND_ORIGINS=http://localhost:5173
```
Never commit `.env` or real passwords. `.env` is ignored by Git.

## Main endpoints
| Method | Path | Auth | Purpose |
|---|---|---|---|
| POST | `/auth/register` | No | Create a normal user |
| POST | `/auth/login` | No | Login and receive JWT |
| GET | `/auth/me` | Yes | Current user's profile |
| POST | `/complaints` | Yes | Submit a complaint |
| GET | `/complaints` | Yes | List current user's complaints |
| GET | `/complaints/{id}` | Yes | Track own complaint |
| GET | `/admin/complaints` | Admin | List all complaints |
| PATCH | `/admin/complaints/{id}` | Admin | Change status/add admin note |

## Important notes
- New registrations always receive the `user` role. Do not allow public registration to choose `admin`.
- For a local demo, create the first admin account manually in the database or add a controlled admin-seeding script with your team. Do not expose an admin-registration endpoint.
- JWT secret and database credentials must be private environment variables.
- This starter uses SQLAlchemy `create_all` for convenience. For a production deployment, add Alembic migrations, rate limiting, HTTPS, logging, backups, and stricter validation.
- Complaint photos are not uploaded by this starter yet; `photo_url` is an optional field only. Add controlled file/cloud storage before relying on image uploads.
- Frontend integration needs a small update to `src/services/api.js` to send the bearer token and match these request/response shapes. The current frontend demo's localStorage auth is not automatically connected.
- Map results currently include coordinates only for complaints where latitude and longitude were provided.
