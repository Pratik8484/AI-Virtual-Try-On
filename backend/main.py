import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from starlette.responses import FileResponse

load_dotenv()

from database import Base, engine
from routes.auth_routes import router as auth_router
from routes.product_routes import router as product_router
from routes.photo_routes import router as photo_router
from routes.tryon_routes import router as tryon_router
from routes.cart_routes import router as cart_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Virtual Try-On API")

origins = os.getenv(
    "CORS_ORIGINS",
    "http://localhost:8080,http://127.0.0.1:8080,http://localhost:8081,http://127.0.0.1:8081",
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in origins],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

static_dir = os.path.join(os.path.dirname(__file__), "static")
uploads_dir = os.path.join(os.path.dirname(__file__), "uploads")
os.makedirs(os.path.join(static_dir, "products"), exist_ok=True)
os.makedirs(os.path.join(uploads_dir, "photos"), exist_ok=True)
os.makedirs(os.path.join(uploads_dir, "results"), exist_ok=True)

app.mount("/static", StaticFiles(directory=static_dir), name="static")
app.mount("/uploads", StaticFiles(directory=uploads_dir), name="uploads")

app.include_router(auth_router)
app.include_router(product_router)
app.include_router(photo_router)
app.include_router(tryon_router)
app.include_router(cart_router)

# Serve frontend build — must be AFTER all API and static mounts
frontend_dir = os.path.join(os.path.dirname(__file__), "frontend_dist")
if os.path.isdir(frontend_dir):
    app.mount("/assets", StaticFiles(directory=os.path.join(frontend_dir, "assets")), name="frontend_assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        file_path = os.path.join(frontend_dir, full_path)
        if os.path.isfile(file_path):
            return FileResponse(file_path)
        return FileResponse(os.path.join(frontend_dir, "index.html"))
else:

    @app.get("/")
    def root():
        return {"message": "AI Virtual Try-On API is running"}
