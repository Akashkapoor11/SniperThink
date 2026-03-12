# SniperThink – Full Stack Developer Assignment

> **Full Stack Developer Hiring Task** — Interactive Strategy Flow (Frontend) + Distributed File Processing System (Backend)

---

## Project Structure

```
sniperthink/
├── frontend/          # React + Vite (Part 1 – Interactive Strategy Flow)
└── backend/           # Node.js + Express (Part 2 – Distributed File Processing)
```

---

## Quick Start

### Prerequisites
- Node.js ≥ 18
- Redis (optional — falls back to in-memory queue if not running)

### 1. Start the Backend

```bash
cd backend
cp .env.example .env        # configure environment variables
npm install
npm run dev                 # starts on http://localhost:5000
```

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev                 # starts on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## Part 1 · Frontend – Interactive Strategy Flow

### Features
- **4 animated strategy steps** — each triggers a unique animation when scrolling into view (`slideFromLeft`, `slideFromRight`, `scaleUp`, `rotateIn`)
- **Fixed progress indicator** — right-side dot navigation tracks active step
- **"I'm Interested" modal** — sends `POST /api/interest` with name, email, and selected step
- **File Upload section** — drag-and-drop with live polling of job status and rendered results
- Fully responsive (mobile-first breakpoints)

### Tech Stack
| Tool | Purpose |
|---|---|
| React 19 + Vite | Framework & bundler |
| Framer Motion | Animations |
| react-intersection-observer | Scroll-trigger |
| Axios | API calls |

### Key Components
```
src/
├── components/
│   ├── Navbar.jsx
│   ├── HeroSection.jsx
│   ├── StrategyFlow.jsx       ← maps strategySteps data → StepCard
│   ├── StepCard.jsx           ← per-step animation + CTA
│   ├── ProgressIndicator.jsx  ← fixed right-side scroll tracker
│   ├── InterestModal.jsx      ← form → POST /api/interest
│   ├── FileUpload.jsx         ← upload + poll + results
│   └── Footer.jsx
└── data/
    └── strategySteps.js       ← structured data source (not hardcoded JSX)
```

---

## Part 2 · Backend – Distributed File Processing System

### Features
- **File Upload** — PDF & TXT, max 10 MB
- **Job Queue** — Bull + Redis (auto-falls back to in-memory mock if Redis is unavailable)
- **Background Worker** — extracts word count, paragraph count, top keywords
- **Job States** — `pending → processing → completed | failed`
- **Retry Logic** — up to 3 attempts with exponential back-off
- **Concurrency Safe** — Bull locking prevents double-processing

### Tech Stack
| Tool | Purpose |
|---|---|
| Node.js + Express | Runtime & API |
| Bull + ioredis | Queue system |
| better-sqlite3 | Database (SQLite for dev; swap to MySQL/PostgreSQL for prod) |
| Multer | File uploads |
| pdf-parse | PDF text extraction |
| natural | NLP utilities |

### Project Structure
```
backend/
├── controllers/           # Request handlers (thin — delegate to services/models)
│   ├── interestController.js
│   ├── uploadController.js
│   └── jobController.js
├── routes/
│   └── index.js           # All API routes registered here
├── services/              # Business logic layer
│   ├── fileProcessingService.js   ← text extraction + analysis pipeline
│   └── queueService.js            ← queue add/get abstraction
├── workers/
│   └── fileProcessor.js   # Queue consumer (delegates to fileProcessingService)
├── models/                # Database query abstractions
│   ├── User.js
│   ├── File.js
│   ├── Job.js
│   └── Result.js
└── config/
    ├── database.js        # SQLite init + schema creation
    └── queue.js           # Bull setup + in-memory fallback
```

### API Reference

#### `POST /api/interest`
Submit an "I'm Interested" lead from the strategy flow.

**Request body**
```json
{ "name": "Jane Doe", "email": "jane@example.com", "step": 2 }
```
**Response `201`**
```json
{ "message": "Interest submitted successfully!", "userId": "uuid", "step": 2 }
```

---

#### `POST /api/upload`
Upload a PDF or TXT file for async processing.

**Request** — `multipart/form-data` with field `file`

**Response `201`**
```json
{ "message": "File uploaded. Processing started.", "jobId": "uuid", "fileId": "uuid", "fileName": "doc.pdf" }
```

---

#### `GET /api/jobs/:jobId`
Poll current job status.

**Response `200`**
```json
{ "jobId": "12345", "status": "processing", "progress": 60 }
```

Possible `status` values: `pending` · `processing` · `completed` · `failed`

---

#### `GET /api/results/:jobId`
Retrieve processed results for a completed job.

**Response `200`**
```json
{
  "jobId": "12345",
  "status": "completed",
  "wordCount": 1200,
  "paragraphCount": 35,
  "topKeywords": ["system", "data", "process"]
}
```

---

### Database Schema

| Table | Fields |
|---|---|
| **users** | `id`, `name`, `email`, `created_at` |
| **files** | `id`, `user_id`, `file_path`, `original_name`, `uploaded_at` |
| **jobs** | `id`, `file_id`, `status`, `progress`, `created_at`, `updated_at` |
| **results** | `id`, `job_id`, `word_count`, `paragraph_count`, `keywords`, `created_at` |

> **Note:** Using SQLite for development convenience. For production, swap `better-sqlite3` in `config/database.js` for a MySQL/PostgreSQL driver (e.g. `mysql2` or `pg`).

---

### Environment Variables

Copy `backend/.env.example` and fill in values:

```env
PORT=5000
FRONTEND_URL=http://localhost:5173

# Redis (optional — in-memory fallback used if not set)
REDIS_HOST=127.0.0.1
REDIS_PORT=6379

# File storage
UPLOAD_DIR=./uploads
MAX_FILE_SIZE_MB=10

# Database
DB_PATH=./database.sqlite
```

---

### Redis / Queue Setup (optional but recommended)

Install Redis locally:

**Windows (WSL2)**
```bash
sudo apt install redis
sudo service redis start
```

**macOS**
```bash
brew install redis
brew services start redis
```

Verify: `redis-cli ping` → should return `PONG`

Without Redis the backend automatically uses an in-memory mock queue — all features work but jobs are not persisted across restarts.

---

## Deliverables

1. ✅ GitHub Repository — complete source code
2. ✅ Database Schema — defined and auto-created in `config/database.js`
3. ✅ API Documentation — this README
4. ✅ Setup Instructions — see Quick Start above
5. ✅ Worker/Queue Configuration — `config/queue.js` with Redis + mock fallback
6. 🎥 Video Demo — architecture walkthrough + live demonstration
