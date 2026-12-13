# Devnandhan — Portfolio (React + Django REST Framework)

A redesigned personal portfolio based on the existing portfolio content and the visual direction discussed: dark editorial layout, cobalt-blue atmosphere, restrained red accents, oversized typography, clean navigation and subtle motion.

## Photo placement

- `frontend/src/assets/devnandhan-hero.jpeg` — the portrait without glasses is used in the first-screen hero.
- `frontend/src/assets/devnandhan-casual.jpeg` — the portrait with glasses is used later in the About section as a secondary photo.

The photos are used as supplied; no face replacement or facial-feature generation is applied.

## Technology stack

### Frontend
- React
- Vite
- CSS
- GSAP for the hero entrance animation
- IntersectionObserver for lightweight section reveals
- Lucide React icons

### Backend
- Python
- Django
- Django REST Framework
- SQLite for local development
- Django Admin for viewing contact messages

Flask has been removed from this version. The frontend and backend are separate, so the React UI can be hosted independently and call the Django API.

## Run locally

### 1. Backend

Open a terminal:

```bash
cd backend
python -m venv venv
```

Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

The API runs at `http://127.0.0.1:8000`.

### 2. Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

If the API is hosted at a different address, create `frontend/.env`:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Restart Vite after changing `.env`.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/profile/` | Public profile information |
| GET | `/api/projects/` | Portfolio projects |
| GET | `/api/skills/` | Skills grouped by category |
| POST | `/api/contact/` | Validates and stores a contact message |

Contact messages are saved in SQLite and can be reviewed at `/admin/` after creating a superuser. The form does not send an email automatically; email delivery can be added later using an email provider.

## Before publishing

1. Add your real LinkedIn profile URL in the footer when ready. The placeholder link has intentionally been omitted.
2. Check every project description and update its status to match the latest implementation.
3. Add project screenshots and working demo/repository links where available.
4. Set a strong `DJANGO_SECRET_KEY`, `DJANGO_DEBUG=0`, `DJANGO_ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS` in the deployment environment.
5. Configure HTTPS, secure cookies, database backups and a production database before collecting real contact messages.
6. Do not commit `.env`, `db.sqlite3`, or Django secret keys.

## Content notes

The portfolio keeps the known education, activities, languages and project context from the earlier version. Skill labels are technology exposure, not percentage-based proficiency claims. Update the content when your experience changes.
