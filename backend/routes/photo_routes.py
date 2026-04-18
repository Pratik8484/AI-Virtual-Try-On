import os
import uuid

from fastapi import APIRouter, Depends, File, UploadFile
from sqlalchemy.orm import Session

from auth import get_current_user
from database import get_db
from models import User, UserPhoto
from schemas import PhotoResponse

router = APIRouter(prefix="/api/photos", tags=["photos"])

UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "..", "uploads", "photos")


@router.post("/upload", response_model=PhotoResponse)
async def upload_photo(
    file: UploadFile = File(...),
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    os.makedirs(UPLOAD_DIR, exist_ok=True)

    ext = os.path.splitext(file.filename or "photo.jpg")[1] or ".jpg"
    filename = f"{uuid.uuid4().hex}{ext}"
    filepath = os.path.join(UPLOAD_DIR, filename)

    contents = await file.read()
    with open(filepath, "wb") as f:
        f.write(contents)

    photo = UserPhoto(user_id=user.id, filename=filename)
    db.add(photo)
    db.commit()
    db.refresh(photo)

    return PhotoResponse(
        id=photo.id,
        url=f"/uploads/photos/{filename}",
    )
