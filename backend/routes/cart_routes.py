import json

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from auth import get_current_user
from database import get_db
from models import CartItem, Product, User
from schemas import AddToCartRequest, CartItemResponse, MessageResponse, ProductResponse

router = APIRouter(prefix="/api/cart", tags=["cart"])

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


@router.get("", response_model=list[CartItemResponse])
def get_cart(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    items = db.query(CartItem).filter(CartItem.user_id == user.id).all()
    out = []
    for item in items:
        product = db.query(Product).filter(Product.id == item.product_id).first()
        if product:
            out.append(CartItemResponse(
                id=item.id,
                product=_product_response(product),
                quantity=item.quantity,
                size=item.size,
                color=item.color,
            ))
    return out


@router.post("", response_model=CartItemResponse, status_code=status.HTTP_201_CREATED)
def add_to_cart(
    body: AddToCartRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    product = db.query(Product).filter(Product.id == body.product_id).first()
    if not product:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")

    existing = (
        db.query(CartItem)
        .filter(
            CartItem.user_id == user.id,
            CartItem.product_id == body.product_id,
            CartItem.size == body.size,
            CartItem.color == body.color,
        )
        .first()
    )

    if existing:
        existing.quantity += body.quantity
        db.commit()
        db.refresh(existing)
        item = existing
    else:
        item = CartItem(
            user_id=user.id,
            product_id=body.product_id,
            quantity=body.quantity,
            size=body.size,
            color=body.color,
        )
        db.add(item)
        db.commit()
        db.refresh(item)

    return CartItemResponse(
        id=item.id,
        product=_product_response(product),
        quantity=item.quantity,
        size=item.size,
        color=item.color,
    )


@router.delete("/{item_id}", response_model=MessageResponse)
def remove_from_cart(
    item_id: int,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    item = db.query(CartItem).filter(CartItem.id == item_id, CartItem.user_id == user.id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Cart item not found")
    db.delete(item)
    db.commit()
    return MessageResponse(message="Item removed from cart")


@router.put("/{item_id}/quantity", response_model=MessageResponse)
def update_quantity(
    item_id: int,
    quantity: int,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    item = db.query(CartItem).filter(CartItem.id == item_id, CartItem.user_id == user.id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Cart item not found")
    if quantity <= 0:
        db.delete(item)
    else:
        item.quantity = quantity
    db.commit()
    return MessageResponse(message="Cart updated")
