from datetime import date
from typing import Optional

from pydantic import BaseModel, ConfigDict

from .models import StatusEnum


class ApplicationBase(BaseModel):
    company: str
    role: str
    job_description: Optional[str] = None
    status: StatusEnum = StatusEnum.applied
    date_applied: Optional[date] = None
    link: Optional[str] = None


class ApplicationCreate(ApplicationBase):
    pass


class ApplicationUpdate(BaseModel):
    company: Optional[str] = None
    role: Optional[str] = None
    job_description: Optional[str] = None
    status: Optional[StatusEnum] = None
    date_applied: Optional[date] = None
    link: Optional[str] = None
    match_score: Optional[float] = None
    match_notes: Optional[str] = None


class ApplicationOut(ApplicationBase):
    id: int
    match_score: Optional[float] = None
    match_notes: Optional[str] = None

    model_config = ConfigDict(from_attributes=True)
