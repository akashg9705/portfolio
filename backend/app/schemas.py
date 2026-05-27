from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional

class ContactSubmissionCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100, examples=["John Doe"])
    email: EmailStr = Field(..., examples=["john.doe@example.com"])
    message: str = Field(..., min_length=10, max_length=2000, examples=["Hello Akash, I loved your portfolio!"])

class ContactSubmissionResponse(BaseModel):
    id: str
    name: str
    email: str
    message: str
    created_at: datetime

    class Config:
        from_attributes = True
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }
