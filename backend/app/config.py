import os
from pydantic_settings import BaseSettings
from typing import List

class Settings(BaseSettings):
    PROJECT_NAME: str = "Akash G - Cyberpunk Portfolio API"
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:5173",  # Vite local dev
        "http://localhost:3000",
        "https://akash-portfolio.vercel.app", # Placeholder for deployment
        "*"
    ]
    
    # SMTP configuration for email notifications
    SMTP_HOST: str = os.getenv("SMTP_HOST", "")
    SMTP_PORT: int = int(os.getenv("SMTP_PORT", "587"))
    SMTP_USER: str = os.getenv("SMTP_USER", "")
    SMTP_PASSWORD: str = os.getenv("SMTP_PASSWORD", "")
    SMTP_FROM_EMAIL: str = os.getenv("SMTP_FROM_EMAIL", "")
    TO_EMAIL: str = os.getenv("TO_EMAIL", "akashg9705@gmail.com")
    
    class Config:
        case_sensitive = True

settings = Settings()
