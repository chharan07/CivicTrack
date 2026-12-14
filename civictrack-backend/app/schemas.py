
from datetime import datetime

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field
)


class RegisterIn(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    email: EmailStr
    role: str
    created_at: datetime


class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class ComplaintCreate(BaseModel):
    title: str = Field(min_length=4, max_length=160)
    category: str = Field(min_length=2, max_length=80)
    description: str = Field(min_length=10, max_length=5000)
    location: str = Field(min_length=2, max_length=255)

    latitude: float | None = Field(
        default=None,
        ge=-90,
        le=90
    )

    longitude: float | None = Field(
        default=None,
        ge=-180,
        le=180
    )

    photo_url: str | None = None


class ComplaintUpdate(BaseModel):
    status: str = Field(
        pattern="^(Submitted|Under Review|In Progress|Resolved|Rejected)$"
    )

    admin_note: str | None = Field(
        default=None,
        max_length=2000
    )


class ComplaintOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    category: str
    description: str
    location: str
    latitude: float | None
    longitude: float | None
    photo_url: str | None
    status: str
    admin_note: str | None
    user_id: int
    created_at: datetime
    updated_at: datetime
