import enum
from datetime import date

from sqlalchemy import Column, Integer, String, Text, Date, Enum, Float
from .database import Base


class StatusEnum(str, enum.Enum):
    applied = "applied"
    screening = "screening"
    interview = "interview"
    offer = "offer"
    rejected = "rejected"


class Application(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    company = Column(String, nullable=False)
    role = Column(String, nullable=False)
    job_description = Column(Text, nullable=True)
    status = Column(Enum(StatusEnum), default=StatusEnum.applied, nullable=False)
    date_applied = Column(Date, default=date.today)
    link = Column(String, nullable=True)

    # Filled in later, in Phase 3, by the AI matching feature.
    match_score = Column(Float, nullable=True)
    match_notes = Column(Text, nullable=True)
