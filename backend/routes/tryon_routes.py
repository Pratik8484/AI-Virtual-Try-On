import json
import os

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from auth import get_current_user
from database import get_db
from models import Product, TryOnResult, User, UserPhoto
from schemas import ProductResponse, TryOnRequest, TryOnResultResponse
from tryon_service import create_tryon as run_tryon

router = APIRouter(prefix="/api/tryon", tags=["tryon"])

PHOTO_DIR = os.path.join(os.path.dirname(__file__), "..", "uploads", "photos")
STATIC_DIR = os.path.join(os.path.dirname(__file__), "..", "static", "products")


def _product_response(p: Product) -> ProductResponse:
    return ProductResponse(
        id=p.id,
        name=p.name,
        category=p.category,
        price=p.price,
        colors=json.loads(p.colors),
        sizes=json.loads(p.sizes),
        rating=p.rating,
        available=p.available,
        image_url=f"/static/products/{p.image_filename}",
    )


@router.post("", response_model=TryOnResultResponse)
def create_tryon(
    body: TryOnRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    photo = db.query(UserPhoto).filter(UserPhoto.id == body.photo_id, UserPhoto.user_id == user.id).first()
    if not photo:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Photo not found")

    product = db.query(Product).filter(Product.id == body.product_id).first()
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    user_photo_path = os.path.join(PHOTO_DIR, photo.filename)
    product_image_path = os.path.join(STATIC_DIR, product.image_filename)

    result_filename = run_tryon(user_photo_path, product_image_path, product.name)

    result = TryOnResult(
        user_id=user.id,
        photo_id=photo.id,
        product_id=product.id,
        result_filename=result_filename,
    )
    db.add(result)
    db.commit()
    db.refresh(result)

    return TryOnResultResponse(
        id=result.id,
        result_url=f"/uploads/results/{result_filename}",
        photo_url=f"/uploads/photos/{photo.filename}",
        product=_product_response(product),
        created_at=str(result.created_at or ""),
    )


@router.get("/history", response_model=list[TryOnResultResponse])
def get_history(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    results = (
        db.query(TryOnResult)
        .filter(TryOnResult.user_id == user.id)
        .order_by(TryOnResult.created_at.desc())
        .all()
    )
    out = []
    for r in results:
        photo = db.query(UserPhoto).filter(UserPhoto.id == r.photo_id).first()
        product = db.query(Product).filter(Product.id == r.product_id).first()
        if photo and product:
            out.append(
                TryOnResultResponse(
                    id=r.id,
                    result_url=f"/uploads/results/{r.result_filename}",
                    photo_url=f"/uploads/photos/{photo.filename}",
                    product=_product_response(product),
                    created_at=str(r.created_at or ""),
                )
            )
    return out
