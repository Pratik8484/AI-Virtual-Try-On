from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from auth import (
    create_token,
    get_current_user,
    hash_password,
    send_otp as send_otp_code,
    verify_otp as verify_otp_code,
    verify_password,
)
from database import get_db
from models import User
from schemas import (
    ChangePasswordRequest,
    LoginRequest,
    MessageResponse,
    SendOtpRequest,
    SignupRequest,
    TokenResponse,
    UpdateProfileRequest,
    UserResponse,
    VerifyOtpRequest,
)

router = APIRouter(prefix="/api/auth", tags=["auth"])


@router.post("/signup", response_model=TokenResponse)
def signup(body: SignupRequest, db: Session = Depends(get_db)):
    if db.query(User).filter(User.email == body.email).first():
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")

    if db.query(User).filter(User.mobile == body.mobile, User.country_code == body.country_code).first():
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Mobile number already registered")

    user = User(
        name=body.name,
        email=body.email,
        mobile=body.mobile,
        country_code=body.country_code,
        hashed_password=hash_password(body.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    return TokenResponse(
        access_token=create_token(user.id),
        user=UserResponse.model_validate(user),
    )


@router.post("/login", response_model=TokenResponse)
def login(body: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == body.email).first()
    if not user or not verify_password(body.password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")

    return TokenResponse(
        access_token=create_token(user.id),
        user=UserResponse.model_validate(user),
    )


@router.post("/send-otp", response_model=MessageResponse)
def send_otp(body: SendOtpRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.mobile == body.mobile, User.country_code == body.country_code).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="No account found with this mobile number")

    send_otp_code(body.country_code, body.mobile)
    return MessageResponse(message="OTP sent successfully")


@router.post("/verify-otp", response_model=TokenResponse)
def verify_otp(body: VerifyOtpRequest, db: Session = Depends(get_db)):
    if not verify_otp_code(body.country_code, body.mobile, body.otp):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired OTP")

    user = db.query(User).filter(User.mobile == body.mobile, User.country_code == body.country_code).first()
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    return TokenResponse(
        access_token=create_token(user.id),
        user=UserResponse.model_validate(user),
    )


@router.get("/me", response_model=UserResponse)
def me(user: User = Depends(get_current_user)):
    return UserResponse.model_validate(user)


@router.put("/profile", response_model=UserResponse)
def update_profile(
    body: UpdateProfileRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if body.email and body.email != user.email:
        existing = db.query(User).filter(User.email == body.email).first()
        if existing:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already in use")
        user.email = body.email

    if body.mobile and body.mobile != user.mobile:
        cc = body.country_code or user.country_code
        existing = db.query(User).filter(User.mobile == body.mobile, User.country_code == cc).first()
        if existing:
            raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Mobile number already in use")
        user.mobile = body.mobile

    if body.name:
        user.name = body.name
    if body.country_code:
        user.country_code = body.country_code

    db.commit()
    db.refresh(user)
    return UserResponse.model_validate(user)


@router.put("/change-password", response_model=MessageResponse)
def change_password(
    body: ChangePasswordRequest,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if not verify_password(body.current_password, user.hashed_password):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Current password is incorrect")

    user.hashed_password = hash_password(body.new_password)
    db.commit()
    return MessageResponse(message="Password updated successfully")
