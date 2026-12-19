# Nitin Dave | AI Engineer Portfolio

Live: https://nitindave.space

![Nitin Dave, AI Engineer](frontend/public/og-image.png)

## About this project

Personal portfolio of Nitin Dave, an AI Engineer based in Surat, India. The frontend is a scroll-driven single-page React app. A small FastAPI backend handles the contact form and stores messages in MongoDB.

## Tech stack

- React 19, react-scripts 5 with CRACO (build tooling)
- Tailwind CSS 3
- Framer Motion 11 (scroll and reveal animation)
- Lenis (smooth scrolling)
- three.js (WebGL neural particle field, 3D logo)
- FastAPI (backend)
- Motor (async MongoDB driver) with PyMongo
- httpx (backend HTTP calls for email)
- pytest (backend tests)

## How it works

- Hero image sequence: the hero holds 117 frames (frontend/src/config.js, FRAME_COUNT = 117). Scrolling scrubs through them on a canvas inside a pinned section, so the photo animates as you scroll.
- Project videos: each project card renders a muted looping video. An IntersectionObserver plays it when the card is about 25% in view and pauses it when it leaves.
- POST /api/contact: validates name, email and message with Pydantic (EmailStr, length limits). Stores the message in the contact_messages collection with a timestamp, then sends an email to the site owner through the configured email proxy. Per-IP rate limit of 5 messages per hour returns 429.
- The Stack section pins the viewport and translates a card rail horizontally as you scroll. The Journey section draws an SVG path with stroke offset tied to scroll progress.
- The nav clock shows live IST time.

## Project structure

```
frontend/            React app
  src/components/    all sections (Hero, Works, About, Stack, Journey, Footer, etc.)
  public/            static assets: frames, videos, posters, og-image, index.html
backend/             FastAPI app (server.py) and requirements.txt
  tests/             pytest suite (test_backend.py)
```

## Run locally

Backend:

1. `cd backend`
2. `pip install -r requirements.txt`
3. copy `backend/.env.example` to `backend/.env` and fill in the values
4. `uvicorn server:app --reload --port 8001`

Frontend:

1. `cd frontend`
2. `yarn install`
3. `yarn start`

The frontend reads REACT_APP_BACKEND_URL to reach the backend.

## Environment variables

| Name | Used in | Purpose |
|------|---------|---------|
| MONGO_URL | backend | MongoDB connection string |
| DB_NAME | backend | MongoDB database name |
| CORS_ORIGINS | backend | allowed CORS origins, comma separated |
| EMERGENT_EMAIL_KEY | backend | API key for the email send proxy |
| EMAIL_FROM_NAME | backend | sender display name for contact emails |
| EMAIL_REPLY_TO | backend | reply-to address for contact emails |
| OWNER_EMAIL | backend | inbox that receives contact form messages |
| REACT_APP_BACKEND_URL | frontend | base URL the frontend calls for the API |

## Tests

Backend tests live in backend/tests/test_backend.py. They cover the health route, the status create/list routes, and the contact route (valid message, invalid email, missing fields).

Run them with:

```
cd backend && pytest
```

Note: the tests default to the deployed preview URL (REACT_APP_BACKEND_URL in test_backend.py) rather than a local server. Point that variable at a running backend to test locally.

## Projects featured on the site

- ClauseIQ: multi-agent contract review. https://github.com/nitindavegit/ClauseIQ
- JobWise: AI hiring platform. https://github.com/nitindavegit/JobWise
- ByteBrief: four-agent news pipeline. https://github.com/nitindavegit/CREWAI-X-Agent
- Manimate: prompt to Manim educational videos. https://github.com/nitindavegit/manimate-vision-forge
- Karma Split: social expense tracker in Flutter. https://github.com/nitindavegit/Karma-Split
- FPP Shooter: first-person shooter prototype in Unreal Engine 5. https://github.com/nitindavegit/Shooting-FPP-game

## Contact

nitindave2111@gmail.com
