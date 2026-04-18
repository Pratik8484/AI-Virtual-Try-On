from pydantic import BaseModel


# ── Auth ──────────────────────────────────────────────────────────

class SignupRequest(BaseModel):
    name: str
    email: str
    mobile: str
    country_code: str = "+91"
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


class SendOtpRequest(BaseModel):
    mobile: str
    country_code: str = "+91"


class VerifyOtpRequest(BaseModel):
    mobile: str
    country_code: str = "+91"
    otp: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: "UserResponse"


class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    mobile: str
    country_code: str

    class Config:
        from_attributes = True


class MessageResponse(BaseModel):
    message: str


class UpdateProfileRequest(BaseModel):
    name: str | None = None
    email: str | None = None
    mobile: str | None = None
    country_code: str | None = None


class ChangePasswordRequest(BaseModel):
    current_password: str
    new_password: str


# ── Products ──────────────────────────────────────────────────────

class ProductResponse(BaseModel):
    id: int
    name: str
    category: str
    price: float
    colors: list[str]
    sizes: list[str]
    rating: float
    available: bool
    image_url: str

    class Config:
        from_attributes = True


# ── Photos ────────────────────────────────────────────────────────

class PhotoResponse(BaseModel):
    id: int
    url: str


# ── Try-On ────────────────────────────────────────────────────────

class TryOnRequest(BaseModel):
    photo_id: int
    product_id: int


class TryOnResultResponse(BaseModel):
    id: int
    result_url: str
    photo_url: str
    product: ProductResponse
    created_at: str

    class Config:
        from_attributes = True


# ── Cart ─────────────────────────────────────────────────────────

class AddToCartRequest(BaseModel):
    product_id: int
    quantity: int = 1
    size: str | None = None
    color: str | None = None


class CartItemResponse(BaseModel):
    id: int
    product: ProductResponse
    quantity: int
    size: str | None
    color: str | None

    class Config:
        from_attributes = True
