from typing import List

from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from . import models, schemas
from .database import engine, get_db

# Creates job_tracker.db and the applications table on first run.
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Job Application Tracker")

# Vite's default dev server port — loosen/tighten this once you deploy.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"status": "ok"}


@app.post("/applications", response_model=schemas.ApplicationOut)
def create_application(app_in: schemas.ApplicationCreate, db: Session = Depends(get_db)):
    db_app = models.Application(**app_in.model_dump())
    db.add(db_app)
    db.commit()
    db.refresh(db_app)
    return db_app


@app.get("/applications", response_model=List[schemas.ApplicationOut])
def list_applications(db: Session = Depends(get_db)):
    return db.query(models.Application).order_by(models.Application.id.desc()).all()


@app.get("/applications/{app_id}", response_model=schemas.ApplicationOut)
def get_application(app_id: int, db: Session = Depends(get_db)):
    db_app = db.query(models.Application).filter(models.Application.id == app_id).first()
    if not db_app:
        raise HTTPException(status_code=404, detail="Application not found")
    return db_app


@app.patch("/applications/{app_id}", response_model=schemas.ApplicationOut)
def update_application(
    app_id: int, app_in: schemas.ApplicationUpdate, db: Session = Depends(get_db)
):
    db_app = db.query(models.Application).filter(models.Application.id == app_id).first()
    if not db_app:
        raise HTTPException(status_code=404, detail="Application not found")
    for field, value in app_in.model_dump(exclude_unset=True).items():
        setattr(db_app, field, value)
    db.commit()
    db.refresh(db_app)
    return db_app


@app.delete("/applications/{app_id}")
def delete_application(app_id: int, db: Session = Depends(get_db)):
    db_app = db.query(models.Application).filter(models.Application.id == app_id).first()
    if not db_app:
        raise HTTPException(status_code=404, detail="Application not found")
    db.delete(db_app)
    db.commit()
    return {"ok": True}
