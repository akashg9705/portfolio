# Akash G - Cyberpunk Edgerunners Full-Stack Portfolio

A premium, recruiter-friendly, dark neon cyberpunk portfolio website built as a full-stack application.

LIVE LINK : https://portfolio-inky-iota-50.vercel.app/

## Core Tech Stack
* **Frontend:** React + Vite + TailwindCSS + Framer Motion
* **Backend:** Python FastAPI
* **Data Storage:** JSON File Store (default) with modular DB layer easily toggleable/upgradable to MySQL.
* **Orchestration:** Docker & Docker Compose

---

## Local Development Setup

### 1. Prerequisites
Ensure you have the following installed:
* [Python 3.11+](https://www.python.org/)
* [Node.js v20+](https://nodejs.org/)
* [Docker Desktop](https://www.docker.com/) (Optional, for containerized run)

### 2. Running Backend (FastAPI)
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create a Python Virtual Environment:
   ```bash
   python -m venv venv
   # Activate on Windows:
   .\venv\Scripts\activate
   # Activate on Linux/macOS:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the development server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
   The backend API will be available at `http://localhost:8000`. You can explore the interactive OpenAPI documentation at `http://localhost:8000/docs`.

### 3. Running Frontend (React SPA)
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

---

## Database Configuration (JSON to MySQL)

By default, the backend operates in **local storage first** mode. Submissions from the contact form are stored in `backend/app/data/submissions.json`.

To upgrade to **MySQL**:
1. Run a MySQL database instance.
2. Define a `DATABASE_URL` environment variable:
   ```bash
   # Example format
   DATABASE_URL=mysql+pymysql://db_user:db_password@localhost:3306/db_name
   ```
3. Restart the FastAPI server. The database helper (`app/database.py`) will automatically establish a MySQL connection and execute the schema initialization table migrations. If the connection fails for any reason, it automatically falls back to JSON file storage.

---

## Docker Containerization

To spin up the entire full-stack application (FastAPI + React built files in Nginx) simultaneously:
1. From the project root, run:
   ```bash
   docker-compose up --build
   ```
2. Open `http://localhost:3000` in your web browser for the React frontend, and `http://localhost:8000/docs` to test the API.
3. Message logs will be persisted inside `./backend/app/data/submissions.json` via docker volumes.
