from fastapi import FastAPI

from app.routes import health, site

app = FastAPI()

app.include_router(health.router, prefix="/api")
app.include_router(site.router, prefix="/api")
