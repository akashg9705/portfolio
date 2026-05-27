from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

from app.config import settings
from app.schemas import ContactSubmissionCreate, ContactSubmissionResponse
from app.mailer import send_contact_email

app = FastAPI(
    title=settings.PROJECT_NAME,
    description="Backend API for Akash G's Cyberpunk Personal Portfolio Website",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
def health_check():
    return {
        "status": "online",
        "timestamp": datetime.utcnow().isoformat(),
        "project": settings.PROJECT_NAME
    }

@app.post(
    "/api/contact",
    response_model=ContactSubmissionResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Submit contact form",
    description="Validates and stores contact form messages from the portfolio website."
)
def submit_contact(submission: ContactSubmissionCreate):
    try:
        email_result = send_contact_email(submission)
        return email_result
    except Exception as e:
        print(f"[API ERROR] Error in submit_contact: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while sending your message. Please try again later."
        )

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
