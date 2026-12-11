from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import Base, engine
from app.routers import auth, complaints, admin

Base.metadata.create_all(bind=engine)

app = FastAPI(title="CivicTrack API", version="1.0.0", description="Backend API for the CivicTrack civic issue reporting platform")

origins = [origin.strip() for origin in settings.frontend_origins.split(",") if origin.strip()]
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

app.include_router(auth.router)
app.include_router(complaints.router)
app.include_router(admin.router)

@app.get("/", tags=["Health"])
def root():
    return {"message": "CivicTrack API is running", "docs": "/docs"}

@app.get("/health", tags=["Health"])
def health():
    return {"status": "ok"}
