import json

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from database import get_db
from models import Product
from schemas import ProductResponse

router = APIRouter(prefix="/api/products", tags=["products"])

def _to_response(p: Product) -> ProductResponse:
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


@router.get("", response_model=list[ProductResponse])
def list_products(
    category: str | None = Query(None),
    sort: str = Query("featured"),
    db: Session = Depends(get_db),
):
    q = db.query(Product)
    if category:
        q = q.filter(Product.category == category)

    if sort == "price-low":
        q = q.order_by(Product.price.asc())
    elif sort == "price-high":
        q = q.order_by(Product.price.desc())
    elif sort == "rating":
        q = q.order_by(Product.rating.desc())
    else:
        q = q.order_by(Product.id.asc())

    return [_to_response(p) for p in q.all()]


@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return _to_response(product)
