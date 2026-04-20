from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from database import get_connection
from datetime import datetime, timedelta
from jose import jwt
from passlib.context import CryptContext

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)


router = APIRouter(tags=["Auth"])

SECRET_KEY = "SUPER_SECRET_KEY"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30


class LoginRequest(BaseModel):
    user_name: str
    user_password: str


def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


@router.post("/login")
def login(data: LoginRequest):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            user_id,
            user_name,
            user_password,
            user_type
        FROM tb_user
        WHERE user_name = %s
    """, (data.user_name,))

    user = cursor.fetchone()
    conn.close()

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Username or password incorrect"
        )

    # 🔐 verify password
    if not verify_password(data.user_password, user["user_password"]):
        raise HTTPException(
            status_code=401,
            detail="Username or password incorrect"
        )

    access_token = create_access_token({
        "user_id": user["user_id"],
        "user_name": user["user_name"],
        "user_type": user["user_type"]
    })

    return {
        "status": "success",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "user_id": user["user_id"],
            "user_name": user["user_name"],
            "user_type": user["user_type"]
        }
    }
