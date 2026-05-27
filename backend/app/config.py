from pydantic_settings import BaseSettings, SettingsConfigDict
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
    SMTP_HOST: str = ""
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    SMTP_FROM_EMAIL: str = ""
    TO_EMAIL: str = "akashg9705@gmail.com"
    
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore"
    )

settings = Settings()
