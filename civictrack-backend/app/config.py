from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    database_url: str = "sqlite:///./civictrack.db"
    secret_key: str = "CHANGE-ME-BEFORE-DEPLOYMENT"
    access_token_expire_minutes: int = 60
    frontend_origins: str = "http://localhost:5173"
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
