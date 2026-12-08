from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, EmailStr
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas import UserOut
from app.services import user_service

router = APIRouter()
bearer = HTTPBearer(auto_error=False)


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class TokenOut(BaseModel):
    token: str
    expires_at: str
    user: UserOut


def current_user(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
    db: Annotated[Session, Depends(get_db)],
) -> UserOut:
    if credentials is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="missing token")
    try:
        payload = user_service.decode_token(credentials.credentials)
    except user_service.AuthError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=str(exc)) from exc
    user = user_service.get_user(db, payload["sub"])
    if user is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="user not found")
    return UserOut.model_validate(user, from_attributes=True)


@router.post("/login", response_model=TokenOut)
def login(payload: LoginIn, db: Annotated[Session, Depends(get_db)]) -> TokenOut:
    try:
        user = user_service.authenticate(db, payload.email, payload.password)
    except user_service.AuthError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail=str(exc)) from exc
    token = user_service.create_access_token(user)
    return TokenOut(
        token=token,
        expires_at=str(user_service.decode_token(token)["exp"]),
        user=UserOut.model_validate(user, from_attributes=True),
    )


@router.post("/logout")
def logout() -> dict[str, bool]:
    return {"ok": True}


@router.get("/me", response_model=UserOut)
def me(user: Annotated[UserOut, Depends(current_user)]) -> UserOut:
    return user


@router.post("/refresh")
def refresh(user: Annotated[UserOut, Depends(current_user)]) -> dict[str, str]:
    return {"token": user.id}
