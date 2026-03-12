# SniperThink Backend — Distributed File Processing System

> **Node.js + Express + Bull + Redis + SQLite**

A production-grade distributed file processing backend that accepts PDF/TXT uploads, queues them via Bull (Redis), processes them with background workers, and stores structured results in a relational database.

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js 18+ |
| Framework | Express.js v5 |
| Queue | Bull v4 (Redis-backed) |
| Database | SQLite (via `better-sqlite3`) |
| File Parsing | `pdf-parse`, native `fs` |
| Unique IDs | `uuid` |

---

## 🚀 Setup & Running

### Prerequisites
- Node.js v18+
- Redis server (for Bull queue) — [Download for Windows](https://github.com/tporadowski/redis/releases)

### Installation
```bash
cd backend
npm install
```

### Environment Variables
Copy `.env.example` to `.env` (already done):
```env
PORT=5000
REDIS_HOST=127.0.0.1
REDIS_PORT=6379
DB_PATH=./database.sqlite
UPLOAD_DIR=./uploads
MAX_FILE_SIZE_MB=10
FRONTEND_URL=http://localhost:5173
```

### Run
```bash
# Start Redis first
redis-server

# Start backend
node index.js
```

> **Note:** If Redis is unavailable, the system automatically falls back to an in-memory mock queue for development.

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

---

### 1. POST `/api/interest`
Submit user interest from the frontend strategy flow.

**Request Body:**
```json
{
  "name": "Jane Smith",
  "email": "jane@company.com",
  "step": "Sniper Identification"
}
```

**Response `201`:**
```json
{
  "message": "Interest submitted successfully!",
  "userId": "uuid-here",
  "step": "Sniper Identification"
}
```

---

### 2. POST `/api/upload`
Upload a PDF or TXT file for background processing.

**Request:** `multipart/form-data` with field `file`
- Accepted types: `.pdf`, `.txt`
- Max size: `10MB`

**Response `201`:**
```json
{
  "message": "File uploaded and queued for processing",
  "jobId": "uuid-string",
  "fileId": "uuid-string",
  "filename": "report.pdf"
}
```

**Error `400`:**
```json
{ "error": "Only PDF and TXT files are allowed" }
```

---

### 3. GET `/api/jobs/:jobId`
Check the current status and progress of a processing job.

**Response `200`:**
```json
{
  "jobId": "12345",
  "status": "processing",
  "progress": 60
}
```

**Possible `status` values:**
- `pending` — job created, waiting in queue
- `processing` — worker is actively processing
- `completed` — results are ready
- `failed` — all retry attempts exhausted

---

### 4. GET `/api/results/:jobId`
Retrieve the processed analysis results for a completed job.

**Response `200`:**
```json
{
  "jobId": "12345",
  "wordCount": 1200,
  "paragraphCount": 35,
  "topKeywords": ["system", "data", "process", "model", "analysis"]
}
```

**Error `404`:**
```json
{ "error": "Results not found for this job" }
```

---

## 🗄️ Database Schema

SQLite database auto-initialized on first start at `./database.sqlite`.

### `users`
| Column | Type | Description |
|---|---|---|
| `id` | TEXT (UUID) | Primary key |
| `name` | TEXT | User's full name |
| `email` | TEXT | User's email |
| `created_at` | DATETIME | Timestamp |

### `files`
| Column | Type | Description |
|---|---|---|
| `id` | TEXT (UUID) | Primary key |
| `user_id` | TEXT | FK → users (nullable) |
| `file_path` | TEXT | Server-side file path |
| `original_name` | TEXT | Original filename |
| `uploaded_at` | DATETIME | Timestamp |

### `jobs`
| Column | Type | Description |
|---|---|---|
| `id` | TEXT (UUID) | Primary key |
| `file_id` | TEXT | FK → files |
| `status` | TEXT | pending / processing / completed / failed |
| `progress` | INTEGER | 0–100 |
| `created_at` | DATETIME | Created timestamp |
| `updated_at` | DATETIME | Last updated |

### `results`
| Column | Type | Description |
|---|---|---|
| `id` | TEXT (UUID) | Primary key |
| `job_id` | TEXT | FK → jobs |
| `word_count` | INTEGER | Total word count |
| `paragraph_count` | INTEGER | Number of paragraphs |
| `keywords` | TEXT | JSON array of top keywords |
| `created_at` | DATETIME | Timestamp |

---

## ⚙️ Worker & Queue Configuration

### Queue: Bull (Redis-backed)
Configured in `config/queue.js`:

```js
{
  attempts: 3,                  // Retry up to 3 times on failure
  backoff: { type: 'exponential', delay: 2000 }, // 2s, 4s, 8s
  removeOnComplete: false,       // Keep job records
  removeOnFail: false,
}
```

### Worker Concurrency
Set to `1` in `workers/fileProcessor.js` — ensures the **same job is never processed by two workers simultaneously** (prevents race conditions).

```js
queue.process(1, processJob);
```

### Processing Pipeline (per job)
```
Upload → pending → processing → (30%) extract text
                              → (60%) count words
                              → (80%) count paragraphs
                              → (90%) extract keywords
                              → (100%) save results → completed
```

### Failure Handling
1. On error: job automatically retried (up to 3 times, exponential backoff)
2. After all retries exhausted: `Job.markFailed(jobId)` — status set to `failed`
3. Frontend polls and shows failure message

---

## 📁 Project Structure
```
backend/
├── config/
│   ├── database.js       # SQLite init + schema
│   └── queue.js          # Bull queue factory (Redis + mock fallback)
├── controllers/
│   ├── uploadController.js   # POST /api/upload
│   ├── jobController.js      # GET /api/jobs/:id, /api/results/:id
│   └── interestController.js # POST /api/interest
├── models/
│   ├── User.js           # users table CRUD
│   ├── File.js           # files table CRUD
│   ├── Job.js            # jobs table CRUD + status mgmt
│   └── Result.js         # results table CRUD
├── routes/
│   └── index.js          # All route definitions + multer config
├── services/
│   ├── fileProcessingService.js  # Text extraction + analysis logic
│   └── queueService.js           # Queue job creation abstraction
├── workers/
│   └── fileProcessor.js  # Bull worker + retry/failure handlers
├── .env                  # Environment config
└── index.js              # Express app entry point
```
